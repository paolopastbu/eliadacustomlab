/**
 * Canali di contatto.
 *
 * Inserisci SOLO i canali realmente attivi (lascia `value: ''` per quelli che
 * non usi: non vengono mostrati). Il pulsante "Raccontami la tua idea" apre il
 * canale indicato in `primaryChannel` (se vuoto, il primo canale compilato).
 * Instagram e TikTok compaiono anche come due pulsanti con il loro logo, in fondo
 * alla sezione contatti; WhatsApp ed email, se li compili, come link di testo.
 *
 * Al momento sono attivi solo Instagram e TikTok. WhatsApp ed email: da compilare
 * solo se l'artista li vuole pubblicare.
 *
 *  - instagram → solo username, senza @        es. 'nomeprofilo'
 *  - tiktok    → solo username, senza @        es. 'nomeprofilo'
 *  - whatsapp  → numero con prefisso, no spazi es. '393331234567'
 *  - email     → indirizzo completo            es. 'ciao@dominio.it'
 */
export type ContactKind = 'instagram' | 'whatsapp' | 'tiktok' | 'email'

export interface ContactChannel {
  kind: ContactKind
  label: string
  value: string
  /** Messaggio precompilato (WhatsApp) o oggetto (email). Facoltativo. */
  prefill?: string
}

export const contactChannels: ContactChannel[] = [
  { kind: 'instagram', label: 'Instagram', value: 'eliada.customlab' },
  { kind: 'whatsapp', label: 'WhatsApp', value: '', prefill: "Ciao! Ho un'idea per una custom." },
  { kind: 'tiktok', label: 'TikTok', value: 'eliada.customlab' },
  { kind: 'email', label: 'Email', value: '', prefill: 'Una custom per me' },
]

/** Canale aperto dal pulsante principale. '' = il primo canale compilato. */
export const primaryChannel: ContactKind | '' = ''

export function channelHref(c: ContactChannel): string {
  const v = c.value.trim().replace(/^@/, '')
  switch (c.kind) {
    case 'instagram':
      return `https://www.instagram.com/${v}/`
    case 'tiktok':
      return `https://www.tiktok.com/@${v}`
    case 'whatsapp': {
      const n = v.replace(/[^\d]/g, '')
      return `https://wa.me/${n}${c.prefill ? `?text=${encodeURIComponent(c.prefill)}` : ''}`
    }
    case 'email':
      return `mailto:${v}${c.prefill ? `?subject=${encodeURIComponent(c.prefill)}` : ''}`
  }
}

export function channelDisplay(c: ContactChannel): string {
  const v = c.value.trim().replace(/^@/, '')
  if (c.kind === 'instagram' || c.kind === 'tiktok') return `@${v}`
  if (c.kind === 'whatsapp') return c.value.trim()
  return v
}

export const activeChannels = contactChannels.filter((c) => c.value.trim() !== '')

export function getPrimaryChannel(): ContactChannel | undefined {
  return activeChannels.find((c) => c.kind === primaryChannel) ?? activeChannels[0]
}
