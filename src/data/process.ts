import type { DoodleKind } from '../lib/doodles'

/**
 * Sei momenti del processo creativo (testi del brief).
 *
 * ⚠️ DA VERIFICARE con l'artista prima della pubblicazione: le fasi sono
 * descritte in modo volutamente generico e NON citano tecniche o materiali
 * specifici (vernici, primer, finiture...). Aggiungili solo se confermati.
 */
export interface ProcessStep {
  n: string
  title: string
  text: string
  doodle: DoodleKind
  /** colore della macchia "fuori registro" dietro al disegno */
  blob: 'pink' | 'lime' | 'yellow'
}

export const processSteps: ProcessStep[] = [
  { n: '01', title: 'La tua idea', text: 'Tutto inizia da qualcosa che immagini.', doodle: 'bulb', blob: 'pink' },
  { n: '02', title: 'Il bozzetto', text: 'Colori, forme e piccoli appunti su carta.', doodle: 'pencil', blob: 'lime' },
  { n: '03', title: 'La preparazione', text: 'La sneaker diventa la mia tela.', doodle: 'sneaker', blob: 'pink' },
  { n: '04', title: 'Colori e pennelli', text: 'Il momento in cui il disegno prende vita.', doodle: 'brush', blob: 'lime' },
  { n: '05', title: 'Gli ultimi dettagli', text: 'Piccole rifiniture che fanno la differenza.', doodle: 'star', blob: 'pink' },
  { n: '06', title: 'La tua custom', text: 'Pronta per essere indossata.', doodle: 'heart', blob: 'lime' },
]

/* ------------------------------------------------------------------ *
 *  Behind the scenes — pagine di sketchbook
 *  ⚠️ Le immagini sono placeholder. Gli appunti (note) sono quelli del brief:
 *  cambiali liberamente per adattarli alle foto che caricherai.
 * ------------------------------------------------------------------ */
export interface Scene {
  id: string
  src: string
  alt: string
  note: string
  /** orientamento della foto, usato per la composizione */
  shape: 'portrait' | 'landscape' | 'square'
  frame: 'print' | 'polaroid' | 'bare'
  tape: 'top' | 'corner' | 'none'
  rotate: number
  placeholder?: boolean
  caption?: string
}

export const scenes: Scene[] = [
  {
    id: 'sketch',
    src: '/images/process/scene-01-sketch.svg',
    alt: 'Bozzetto su carta con appunti di colore',
    note: 'Si comincia!',
    shape: 'portrait',
    frame: 'print',
    tape: 'top',
    rotate: -3,
    placeholder: true,
  },
  {
    id: 'brushes',
    src: '/images/process/scene-02-brushes.svg',
    alt: 'Matite, pennelli e colori sul tavolo di lavoro',
    note: 'A little bit of colour.',
    shape: 'landscape',
    frame: 'polaroid',
    tape: 'corner',
    rotate: 2.2,
    placeholder: true,
  },
  {
    id: 'shape',
    src: '/images/process/scene-03-wip.svg',
    alt: 'Una sneaker ancora incompleta, a metà lavorazione',
    note: 'Prende forma...',
    shape: 'square',
    frame: 'print',
    tape: 'top',
    rotate: -1.6,
    placeholder: true,
  },
  {
    id: 'hands',
    src: '/images/process/scene-04-hands.svg',
    alt: "Le mani dell'artista mentre dipingono un dettaglio",
    note: 'Almost there.',
    shape: 'portrait',
    frame: 'polaroid',
    tape: 'none',
    rotate: 3.2,
    placeholder: true,
  },
  {
    id: 'final',
    src: '/images/process/scene-05-detail.svg',
    alt: 'Dettaglio della pittura a fine lavorazione',
    note: 'The final touch.',
    shape: 'landscape',
    frame: 'print',
    tape: 'corner',
    rotate: -2.4,
    placeholder: true,
  },
]
