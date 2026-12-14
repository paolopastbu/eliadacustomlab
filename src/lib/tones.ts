export type Tone = 'pink' | 'lime' | 'yellow' | 'white' | 'ink' | 'cream'

/** Colore pieno per ogni tono (sempre via design token). */
export const toneFill: Record<Tone, string> = {
  pink: 'var(--color-pink)',
  lime: 'var(--color-lime)',
  yellow: 'var(--color-yellow)',
  white: 'var(--color-white)',
  ink: 'var(--color-ink)',
  cream: 'var(--color-cream)',
}

/** Versione più scura, per contorni e nervature. */
export const toneDeep: Record<Tone, string> = {
  pink: 'var(--color-pink-deep)',
  lime: 'var(--color-lime-deep)',
  yellow: '#d49a00',
  white: 'var(--color-ink)',
  ink: 'var(--color-ink)',
  cream: '#cdb86a',
}
