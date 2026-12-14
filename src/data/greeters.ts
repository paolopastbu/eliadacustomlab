/**
 * Le GIF dell'artista: una per sezione. La ragazza spunta dal bordo destro
 * della pagina, nell'angolo in basso a destra della sezione.
 *
 * Per CAMBIARE una GIF: sostituisci il file in public/images/ (o cambia `src`
 * qui sotto) e lancia `npm run greeters:optimize`. Per TOGLIERNE una: `enabled: false`.
 *
 * Le GIF originali pesano ~480 KB l'una: lo script crea versioni WebP animate
 * più leggere (e un fotogramma fermo per chi ha "riduci movimento"), e il sito usa
 * quelle. Le GIF restano solo come originali e non vengono pubblicate.
 */
export type GreeterSlot =
  | 'hero'
  | 'about'
  | 'process'
  | 'project-1'
  | 'project-2'
  | 'project-3'
  | 'archive'
  | 'scenes'
  | 'contact'

export interface GreeterConfig {
  /** percorso della GIF originale dentro public/ */
  src: string
  /** cosa fa nell'animazione: serve solo come promemoria (le GIF sono decorative, senza testo alternativo) */
  note: string
  enabled?: boolean
}

export const greetersEnabled = true

export const greeters: Record<GreeterSlot, GreeterConfig> = {
  hero: {
    src: '/images/Animated Artist Waving Sprite Grid.gif',
    note: 'spunta dal bordo, saluta e rientra',
  },
  about: {
    src: '/images/Paint-Splashed Sneaker Surprise-1.gif',
    note: 'tiene una sneaker bianca, schizzi di colore le scoppiano intorno',
  },
  process: {
    src: '/images/Animated Girl Reveals Shoe Doodle-5.gif',
    note: 'disegna una sneaker sul taccuino e la mostra',
  },
  'project-1': {
    src: '/images/Animated Painted Sneaker Showcase-2.gif',
    note: 'mostra la sneaker con gli schizzi di colore',
  },
  'project-2': {
    src: '/images/Red-Haired Artist’s Sneaker Transformation-6.gif',
    note: 'dipinge la sneaker bianca fino a farla rosa, occhi a cuoricino',
  },
  'project-3': {
    src: '/images/Right-Edge Sneaker Peek Animation-3.gif',
    note: 'spunta dal bordo con la sneaker',
  },
  archive: {
    src: '/images/Curious Inspection to Thumbs Up-7.gif',
    note: 'osserva con la lente d’ingrandimento, poi pollice in su',
  },
  scenes: {
    src: '/images/Painterly Artist’s Lucky Brushstroke-9.gif',
    note: 'dà una pennellata e incrocia le dita',
  },
  contact: {
    src: '/images/Animated Girl Presenting Smartphone-10.gif',
    note: 'presenta uno smartphone',
  },
}
