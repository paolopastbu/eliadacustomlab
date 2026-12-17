import type { Splat } from '../components/decorations/PaintSplats'
import type { Tone } from '../lib/tones'

/**
 * Macchie di pittura sparse per la pagina (la hero ha le sue, in HeroSection).
 *
 * Stanno nelle fasce libere in fondo alle sezioni (a sinistra e al centro: a destra c'è
 * la ragazza) e in qualche spazio vuoto di lato, sempre dietro al contenuto.
 * Il colore è sempre diverso dal fondo della sezione.
 *
 * Le classi senza prefisso valgono su telefono e tablet, quelle con `lg:` dai 1024 px in su.
 * Per toglierne una cancella la riga; per spostarla cambia le classi (`bottom-[x%]` e
 * `top-[x%]` sono percentuali dell'altezza della sezione; `w-` è la larghezza dell'immagine,
 * la macchia è circa metà); per cambiarne la forma cambia `seed`.
 */
export const splats: Record<'about' | 'process' | 'archive' | 'scenes' | 'contact' | 'footer', Splat[]> = {
  // fondo lime
  about: [
    { tone: 'yellow', seed: 31, r: 40, splatter: 8, className: 'bottom-[1.5%] left-[3vw] w-[34vw] max-w-[240px] lg:bottom-[3%] lg:left-[4%] lg:w-[15vw]' },
    { tone: 'pink', seed: 32, r: 30, splatter: 6, className: 'bottom-[0.5%] left-[44vw] w-[22vw] max-w-[150px] lg:bottom-[2%] lg:left-[36%] lg:w-[8vw]', from: 5, delay: 0.5 },
    { tone: 'white', seed: 33, r: 26, splatter: 5, className: 'bottom-[5%] left-[62%] hidden w-[7vw] max-w-[110px] lg:block', delay: 0.6 },
  ],
  // fondo giallo
  process: [
    { tone: 'pink', seed: 41, r: 40, splatter: 8, className: 'bottom-[1.5%] left-[3vw] w-[34vw] max-w-[240px] lg:bottom-[3%] lg:left-[16%] lg:w-[13vw]' },
    { tone: 'lime', seed: 42, r: 30, splatter: 6, className: 'bottom-[0.5%] left-[44vw] w-[22vw] max-w-[150px] lg:bottom-[2%] lg:left-[50%] lg:w-[8vw]', from: 5, delay: 0.5 },
    { tone: 'white', seed: 43, r: 24, splatter: 5, className: 'bottom-[4%] right-[22%] hidden w-[6vw] max-w-[100px] lg:block', delay: 0.6 },
  ],
  // fondo rosa, sezione molto alta: qui solo le due macchie in fondo; quelle tra una sottosezione e l'altra sono in `archiveGapSplats`
  archive: [
    { tone: 'yellow', seed: 61, r: 40, splatter: 8, className: 'bottom-[0.6%] left-[3vw] w-[34vw] max-w-[150px] md:bottom-[0.1%] md:left-[22vw] md:w-[19vw] lg:bottom-[1%] lg:left-[3%] lg:w-[14vw]' },
    { tone: 'lime', seed: 62, r: 30, splatter: 6, className: 'bottom-[0.2%] left-[44vw] w-[22vw] max-w-[150px] lg:bottom-[0.8%] lg:left-auto lg:right-[14%] lg:w-[8vw]', from: 5, delay: 0.5 },
  ],
  // fondo bianco-carta (su telefono e tablet la macchia gialla sta nello spazio a destra della prima foto; la rosa in basso, accanto alla GIF)
  scenes: [
    { tone: 'pink', seed: 71, r: 38, splatter: 8, className: 'bottom-[0.5%] left-[48vw] w-[24vw] max-w-[170px] lg:bottom-[3%] lg:left-[3%] lg:w-[13vw]' },
    { tone: 'yellow', seed: 72, r: 32, splatter: 6, className: 'right-[3vw] top-[36%] w-[22vw] max-w-[150px] md:right-[8vw] md:top-[24%] md:w-[14vw] lg:right-[3%] lg:top-[44%] lg:w-[8vw]', from: 5, delay: 0.5 },
    { tone: 'lime', seed: 73, r: 26, splatter: 5, className: 'bottom-[4%] left-[40%] hidden w-[7vw] max-w-[110px] lg:block', delay: 0.6 },
  ],
  // fondo lime
  contact: [
    { tone: 'pink', seed: 81, r: 36, splatter: 7, className: 'bottom-[1.5%] right-[34vw] w-[28vw] max-w-[190px] lg:bottom-[3%] lg:right-[18%] lg:w-[10vw]' },
    { tone: 'yellow', seed: 82, r: 28, splatter: 6, className: 'bottom-[2%] left-[47%] hidden w-[7vw] max-w-[110px] lg:block', from: 5, delay: 0.5 },
  ],
  // fondo lime, sezione bassa: la firma occupa il centro, le macchie vanno negli angoli
  footer: [
    { tone: 'pink', seed: 91, r: 32, splatter: 6, className: 'bottom-[6%] left-[3%] w-[24vw] max-w-[160px] lg:bottom-[8%] lg:left-[4%] lg:w-[9vw]' },
    { tone: 'yellow', seed: 92, r: 28, splatter: 5, className: 'bottom-[4%] right-[3vw] w-[22vw] max-w-[140px] lg:bottom-auto lg:right-[4%] lg:top-[10%] lg:w-[7vw]', from: 5, delay: 0.5 },
  ],
}

/**
 * Macchie nello spazio tra una sottosezione dell'archivio e la successiva (una per spazio: 3).
 * Sono posizionate rispetto alla sottosezione che le precede, a metà dello spazio vuoto
 * (`--group-gap`, vedi .archive-wrap in styles/index.css), sul lato opposto al titolo che segue.
 */
export const archiveGapSplats: Splat[] = [
  { tone: 'yellow', seed: 101, r: 34, splatter: 7, className: 'left-[4%] top-[calc(100%_+_var(--group-gap)/2)] w-[24vw] max-w-[170px] -translate-y-1/2 md:left-[8%] md:w-[12vw]' },
  { tone: 'lime', seed: 102, r: 32, splatter: 6, className: 'right-[5%] top-[calc(100%_+_var(--group-gap)/2)] w-[22vw] max-w-[160px] -translate-y-1/2 md:right-[10%] md:w-[11vw]', from: 5, delay: 0.3 },
  { tone: 'white', seed: 103, r: 30, splatter: 6, className: 'left-[6%] top-[calc(100%_+_var(--group-gap)/2)] w-[22vw] max-w-[160px] -translate-y-1/2 md:left-[12%] md:w-[11vw]', delay: 0.3 },
]

/** Macchie dei tre progetti: colori diversi dal fondo, posizioni che cambiano da un progetto all'altro. */
export function projectSplats(index: number, bg: Tone): Splat[] {
  const [a, b]: [Tone, Tone] = bg === 'pink' ? ['yellow', 'lime'] : bg === 'lime' ? ['pink', 'yellow'] : ['pink', 'lime']
  const seed = 50 + index * 10
  // tre disposizioni, una per progetto. Nel secondo, su telefono, in fondo c'è la nota
  // "One brushstroke at a time": lì la macchia va in alto a sinistra.
  const layouts: [string, string][] = [
    [
      'bottom-[1.5%] left-[3vw] w-[34vw] max-w-[240px] lg:bottom-[3%] lg:left-[4%] lg:w-[14vw]',
      'bottom-[0.5%] left-[44vw] w-[22vw] max-w-[150px] lg:bottom-[2%] lg:left-[34%] lg:w-[8vw]',
    ],
    [
      'left-[5vw] top-[0.4%] w-[26vw] max-w-[180px] lg:bottom-[3%] lg:left-[14%] lg:top-auto lg:w-[13vw]',
      'hidden lg:bottom-[2%] lg:left-[40%] lg:block lg:w-[7vw]',
    ],
    [
      'bottom-[1.5%] left-[26vw] w-[30vw] max-w-[210px] lg:bottom-[3%] lg:left-[22%] lg:w-[13vw]',
      'bottom-[0.5%] left-[62vw] w-[18vw] max-w-[130px] lg:bottom-[2%] lg:left-[48%] lg:w-[7vw]',
    ],
  ]
  const [posA, posB] = layouts[index % layouts.length]
  return [
    { tone: a, seed: seed + 1, r: 38, splatter: 8, className: posA },
    { tone: b, seed: seed + 2, r: 30, splatter: 6, className: posB, from: 5, delay: 0.5 },
  ]
}
