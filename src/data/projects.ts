/**
 * Creazioni in evidenza ("Selected works"): per ora una sola, la prima custom.
 * Per aggiungerne altre copia il blocco qui sotto, cambia `id`, `number`, `tone` e `side`.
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
  /** quale parte della foto deve restare visibile quando viene ritagliata, es. '85% 50%' (predefinito: il centro) */
  position?: string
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
  /** foto di dettaglio, piccola e inclinata sul bordo della principale (facoltativa) */
  detail?: ProjectPhoto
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
      src: '/images/projects/custom-01-main.jpeg',
      alt: 'Sneaker dipinte a mano in stile cartoon, con pannelli corallo, malva, azzurro e bianco e contorni neri',
      placeholder: false,
      // la scarpa è un po' spostata a destra: senza questo il ritaglio ne taglia la punta
      position: '85% 50%',
    },
    tone: 'pink',
    grain: false,
    side: 'right',
    placeholder: true,
  },
]
