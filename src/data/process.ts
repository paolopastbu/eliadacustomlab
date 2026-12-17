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
 *  Due foto vere: il lavoro a metà e il risultato finale. Gli appunti (note)
 *  sono quelli del brief; cambiali pure. Per aggiungere una pagina aggiungi
 *  una voce qui sotto e il suo posto in `PLACE` (BehindTheScenesSection.tsx).
 * ------------------------------------------------------------------ */
export interface Scene {
  id: string
  src: string
  alt: string
  note: string
  /** proporzioni della foto ("3 / 4"): uguali a quelle del file, così non viene ritagliata */
  ratio: string
  frame: 'print' | 'polaroid' | 'bare'
  tape: 'top' | 'corner' | 'none'
  rotate: number
  placeholder?: boolean
  caption?: string
}

export const scenes: Scene[] = [
  {
    id: 'wip',
    src: '/images/process/scene-01-wip.jpeg',
    alt: 'Giacca di jeans su un tavolo bianco con la schiena dipinta a metà, una Notte stellata in blu con la luna gialla e il cipresso ancora da colorare; accanto una tavolozza con tre blu e dei flaconi di colore',
    note: 'Prende forma...',
    ratio: '3 / 4',
    frame: 'print',
    tape: 'top',
    rotate: -2.4,
  },
  {
    id: 'final',
    src: '/images/process/scene-02-final.jpeg',
    alt: 'Gilet di jeans appeso a una gruccia, con sulla schiena la Notte stellata finita: cielo blu a pennellate, luna arancione e cipresso nero',
    note: 'The final touch.',
    ratio: '3 / 4',
    frame: 'print',
    tape: 'corner',
    rotate: 2.2,
  },
]
