// The Claude Code mod: the same cards in a pane, without Herdr or Node.
// It listens to the session itself instead of reading transcript files.
import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionMessage } from 'claude-code'

import type { Turn } from '../types'
import { agoIn, durationIn, firstWords, match, word } from '../words.mjs'

const PANE = 'request-cards'
const KEEP = 200
const turns = atom({ plugin: 'request-cards', key: 'turns' } as const, [] as Turn[], { shape: 'turns-1' })
const opened = atom({ plugin: 'request-cards', key: 'opened' } as const, -1)
const now = atom({ plugin: 'request-cards', key: 'now' } as const, 0)

let language = 'en'
const say = (name: string, n?: number) => word(language, name, n)

const pickLanguage = async ($: EngineInterface) => {
  let chosen = ''
  try {
    chosen = await $.fs.read(`${(await $.env.get('HOME')) ?? ''}/.config/herdr/plugins/config/meccatol.request-cards/language`)
  } catch {
    chosen = ''
  }
  return match(await $.env.get('REQUEST_CARDS_LANGUAGE')) || match(chosen.trim()) || match(Intl.DateTimeFormat().resolvedOptions().locale) || 'en'
}

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim()
const isTyped = (message: SessionMessage) =>
  message.role === 'user' && !message.toolResults?.length && message.text.trim() !== '' && !/^\s*(<|\[Request interrupted|This session is being continued|Another Claude session|Caveat:)/.test(message.text)

/** The conversation from before the mod was there, without times. */
const earlier = (messages: readonly SessionMessage[]) => {
  const list: Turn[] = []
  for (const message of messages) {
    if (isTyped(message)) list.push({ prompt: message.text, answer: '', tools: 0, doing: '', isDone: true })
    const turn = list.at(-1)
    if (turn === undefined || message.role !== 'assistant') continue
    turn.tools += message.toolUses.length
    if (message.text.trim() !== '') turn.answer = message.text
  }
  return list.slice(-KEEP)
}

const changeLast = ($: EngineInterface, change: (turn: Turn) => Turn) =>
  update($, turns, list => list.map((turn, index) => (index === list.length - 1 ? change(turn) : turn)))

export const register: Register = on => {
  // Only watches: a failure here must never hold up a prompt or a tool.
  const note = (work: () => Promise<unknown>) => void work().catch(() => undefined)

  on('session.start', async ($, e, next) => {
    language = await pickLanguage($)
    await $.command.register({ name: 'request-cards', description: 'Your requests, the answers and live progress as cards' })
    const result = await next(e)
    note(async () => {
      if ((await read($, turns)).length > 0) return
      const list = earlier(await $.session.messages())
      await update($, turns, current => (current.length > 0 ? current : list))
    })
    $.clock.every(5000, async () => {
      if ((await read($, turns)).at(-1)?.isDone === false) {
        const time = await $.clock.now()
        await update($, now, () => time)
      }
    })
    return result
  })

  on('command.run', { command: 'request-cards' }, async $ => {
    const time = await $.clock.now()
    await update($, now, () => time)
    await $.ui.open({ id: PANE, title: say('requests', (await read($, turns)).length), columns: 48 })
    return { text: say('requests', (await read($, turns)).length) }
  })

  on('prompt.submit', ($, e, next) => {
    if (!e.isMeta && (e.origin.kind === 'composer' || e.origin.kind === 'bridge') && e.text.trim() !== '') {
      note(async () => {
        const at = await $.clock.now()
        await update($, turns, list => [...list.map(turn => ({ ...turn, isDone: true })), { prompt: e.text, answer: '', tools: 0, doing: '', isDone: false, at }].slice(-KEEP))
        await update($, now, () => at)
      })
    }
    return next(e)
  }).catch(($, e, next) => next(e))

  on('tool.call', ($, e, next) => {
    if (e.agentId === undefined) {
      const input = e as unknown as { description?: unknown; file_path?: unknown }
      const doing = typeof input.description === 'string' ? input.description : typeof input.file_path === 'string' ? (input.file_path.split('/').at(-1) ?? e.tool) : e.tool
      note(() => changeLast($, turn => (turn.isDone ? turn : { ...turn, tools: turn.tools + 1, doing })))
    }
    return next(e)
  }).catch(($, e, next) => next(e))

  on('turn.complete', ($, e, next) => {
    if (e.agentId === undefined) {
      note(async () => {
        const time = await $.clock.now()
        await changeLast($, turn => ({ ...turn, isDone: true, doing: '', ms: turn.at === undefined ? e.durationMs : time - turn.at, answer: e.reason === 'answer' && e.answer.trim() !== '' ? e.answer : turn.answer }))
        await update($, now, () => time)
      })
    }
    return next(e)
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button, Markdown } = $.ui.resolve(e)
    const list = await read($, turns)
    const open = await read($, opened)
    const time = await read($, now)
    if (list.length === 0) return <Text dimColor>{say('noRequests')}</Text>
    // The newest card comes first, where a pane starts.
    return (
      <Box flexDirection="column">
        {list.map((turn, index) => {
          const running = !turn.isDone
          const isOpen = open === index
          const spent = running && turn.at !== undefined ? Math.max(0, time - turn.at) : turn.ms
          const facts = [spent === undefined ? '' : durationIn(language, spent), turn.tools > 0 ? say('tools', turn.tools) : ''].filter(Boolean).join('   ')
          const when = running ? say('running') : turn.at === undefined ? '' : agoIn(language, turn.at + (turn.ms ?? 0), Math.max(time, turn.at))
          return (
            <Box key={`card-${index}`} flexDirection="column" flexShrink={0} borderStyle="round" borderColor={running ? 'yellow' : isOpen ? 'blue' : 'gray'} paddingX={1}>
              <Box key="top" flexDirection="row" justifyContent="space-between">
                <Text key="facts" color={running ? 'yellow' : undefined} dimColor={!running}>{`${index + 1}  ${running ? '◐' : '●'} ${facts}`}</Text>
                <Text key="when" color={running ? 'yellow' : undefined} dimColor={!running}>{when}</Text>
              </Box>
              <Button key={`prompt-${index}`} plain onPress={() => update($, opened, current => (current === index ? -1 : index))}>
                <Text bold maxLines={isOpen ? 40 : 2}>{isOpen ? turn.prompt.trim() : oneLine(turn.prompt)}</Text>
              </Button>
              {running ? <Text key="doing" dimColor maxLines={2}>{turn.doing || say('thinking')}</Text>
                : isOpen ? <Markdown key="answer" text={turn.answer || say('noAnswer')} />
                : <Text key="answer" dimColor maxLines={2}>{firstWords(turn.answer) || say('noAnswer')}</Text>}
            </Box>
          )
        }).reverse()}
      </Box>
    )
  })
}
