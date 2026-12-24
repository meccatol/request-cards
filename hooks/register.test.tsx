import { expect, test } from 'claude-code/testing'

const PANE = { plugin: 'request-cards', component: 'Pane', requestId: 'request-cards', props: { title: 'Requests', isFocused: false, bodyColumns: 48, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

test('shows the conversation from before the mod, and opens and closes an answer', async ($, on) => {
  on('command.register', () => ({ value: { command: 'request-cards' } }))
  on('env.get', (_, e) => ({ value: e.name === 'REQUEST_CARDS_LANGUAGE' ? 'en' : '/home/you' }))
  on('fs.read', () => ({ deny: 'no file' }))
  on('clock.every', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.messages', () => ({ value: [
    { role: 'user', text: 'Why does checkout fail?', toolUses: [] },
    { role: 'assistant', text: '`cart.ts` takes two codes.\n\n## Fix\n\n```ts\nconst x = 1\n```\nStop at zero.', toolUses: [] },
    { role: 'user', text: '<system>not typed</system>', toolUses: [] },
  ] }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  for (let i = 0; i < 50; i += 1) await Promise.resolve() // the earlier messages are read in the background
  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /Why does checkout fail/ }))?.text).toBe('Why does checkout fail?')
    expect((await ui.find({ type: 'Text', text: /two codes/ }))?.text).toBe('cart.ts takes two codes. Stop at zero.')
    await ui.press({ key: 'prompt-0' })
    expect((await ui.find({ type: 'Markdown' }))?.props.text).toMatch(/const x = 1/)
    await ui.press({ key: 'prompt-0' })
    expect(await ui.find({ type: 'Markdown' })).toBeUndefined()
    await ui.unmount()
  }
})
