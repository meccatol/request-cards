export const NAMES: string[]
export const WORDS: Record<string, string[]>
export const LANGUAGES: string[]
export function match(tag: string | undefined): string
export function word(lang: string, name: string, n?: string | number): string
export function durationIn(lang: string, ms: number): string
export function agoIn(lang: string, at: number, now: number): string
export function firstWords(markdown: string): string
