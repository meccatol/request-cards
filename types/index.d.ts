export type Turn = { prompt: string; answer: string; tools: number; doing: string; isDone: boolean; at?: number; ms?: number }

declare module 'claude-code' {
  interface PluginState {
    'request-cards': { turns: Shaped<Turn[]>; opened: number; now: number }
  }
}
