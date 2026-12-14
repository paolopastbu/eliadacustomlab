/**
 * Creazioni in evidenza ("Selected works").
 *
 * ⚠️ DA SCRIVERE: nomi e testi sono segnaposto neutri, NON informazioni reali.
 * Per ogni custom racconta in prima persona l'idea di partenza (idea) e il
 * lavoro a mano (handwork): colori scelti, dettagli, tempo. Poi metti
 * `placeholder: false` e sostituisci le immagini in public/images/projects/.
 */
export type Tone = 'pink' | 'lime' | 'yellow'

export interface ProjectPhoto {
  src: string
  alt: string
  /** true finché l'immagine è un segnaposto da sostituire */
  placeholder?: boolean
  /** Annotazione manoscritta, breve e discreta */
  note?: string
}

export interface Project {
  id: string
  /** numero progressivo della custom, es. '01' */
  number: string
  /** nome del progetto, mostrato con il font manoscritto */
  name: string
  /** THE IDEA — breve racconto dell'ispirazione */
  idea: string
  /** THE HANDWORK — lavoro manuale, colori, dettagli */
  handwork: string
  main: ProjectPhoto
  detail: ProjectPhoto
  /** fotografie work in progress (facoltative) */
  wip?: ProjectPhoto[]
  /** fondo della sezione */
  tone: Tone
  /** fondo granuloso (true) o piatto (false) */
  grain: boolean
  /** lato della fotografia principale */
  side: 'left' | 'right'
  /** true finché testi o nome sono segnaposto */
  placeholder?: boolean
}

export const projects: Project[] = [
  {
    id: 'custom-01',
    number: '01',
    name: 'La prima custom',
    idea: "Qui racconto da dove è partita questa custom: la richiesta, un personaggio, un colore, un'immagine. (Testo da scrivere.)",
    handwork:
      'Qui racconto il lavoro a mano: i colori che ho scelto, i dettagli, il tempo che ci è voluto. (Testo da scrivere.)',
    main: {
      src: '/images/projects/custom-01-main.svg',
      alt: 'Prima creazione in evidenza: sneaker dipinta a mano',
      placeholder: true,
      note: 'Hand-painted',
    },
    detail: {
      src: '/images/projects/custom-01-detail.svg',
      alt: 'Dettaglio della prima creazione',
      placeholder: true,
      note: 'Little details',
    },
    tone: 'pink',
    grain: false,
    side: 'right',
    placeholder: true,
  },
  {
    id: 'custom-02',
    number: '02',
    name: 'La seconda custom',
    idea: "Qui racconto da dove è partita questa custom: la richiesta, un personaggio, un colore, un'immagine. (Testo da scrivere.)",
    handwork:
      'Qui racconto il lavoro a mano: i colori che ho scelto, i dettagli, il tempo che ci è voluto. (Testo da scrivere.)',
    main: {
      src: '/images/projects/custom-02-main.svg',
      alt: 'Seconda creazione in evidenza: sneaker dipinta a mano',
      placeholder: true,
      note: 'One brushstroke at a time',
    },
    detail: {
      src: '/images/projects/custom-02-detail.svg',
      alt: 'Dettaglio della seconda creazione',
      placeholder: true,
      note: 'Little details',
    },
    wip: [
      {
        src: '/images/projects/custom-02-wip-01.svg',
        alt: 'Seconda creazione durante la lavorazione',
        placeholder: true,
        note: 'Work in progress',
      },
    ],
    tone: 'lime',
    grain: true,
    side: 'left',
    placeholder: true,
  },
  {
    id: 'custom-03',
    number: '03',
    name: 'La terza custom',
    idea: "Qui racconto da dove è partita questa custom: la richiesta, un personaggio, un colore, un'immagine. (Testo da scrivere.)",
    handwork:
      'Qui racconto il lavoro a mano: i colori che ho scelto, i dettagli, il tempo che ci è voluto. (Testo da scrivere.)',
    main: {
      src: '/images/projects/custom-03-main.svg',
      alt: 'Terza creazione in evidenza: sneaker dipinta a mano',
      placeholder: true,
      note: 'Hand-painted',
    },
    detail: {
      src: '/images/projects/custom-03-detail.svg',
      alt: 'Dettaglio della terza creazione',
      placeholder: true,
      note: 'From my sketchbook',
    },
    tone: 'yellow',
    grain: false,
    side: 'right',
    placeholder: true,
  },
]
