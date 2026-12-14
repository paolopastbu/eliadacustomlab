/**
 * Scarabocchi per i cerchi del processo (lampadina, matita, sneaker, pennello,
 * stella, cuore). Sono liste di punti "autografe" in un box 64×64, poi
 * ammorbidite e leggermente sporcate con un seed: non sono icone di una libreria.
 */
import { hashSeed, jitter, mulberry32, poly, smooth, type Pt } from './handDrawn'

export type DoodleKind = 'bulb' | 'pencil' | 'sneaker' | 'brush' | 'star' | 'heart'

interface Stroke {
  pts: Pt[]
  closed?: boolean
  /** true = polilinea (spigoli netti), false/omesso = curva morbida */
  sharp?: boolean
  /** tratto più leggero (dettagli) */
  thin?: boolean
}

const star5 = (cx: number, cy: number, R: number): Pt[] => {
  const out: Pt[] = []
  for (let k = 0; k <= 5; k++) {
    const a = -Math.PI / 2 + ((Math.PI * 2) / 5) * ((k * 2) % 5)
    out.push([cx + R * Math.cos(a), cy + R * Math.sin(a)])
  }
  return out
}

const DOODLES: Record<DoodleKind, Stroke[]> = {
  bulb: [
    { pts: [[24, 44], [22, 37], [17, 31], [15, 24], [18, 15], [26, 9.5], [35, 9], [44, 13], [48, 21], [46, 30], [41, 37], [40, 44]] },
    { pts: [[24.5, 47.5], [39.5, 48.5]], sharp: true },
    { pts: [[26, 52], [38, 52.5]], sharp: true },
    { pts: [[29, 56], [35, 56]], sharp: true },
    { pts: [[28, 44], [28, 34], [30.5, 28], [32.5, 33], [34.5, 28], [36.5, 34], [36, 44]], thin: true },
    { pts: [[32, 0.5], [32, 4.5]], sharp: true, thin: true },
    { pts: [[10, 9], [13.5, 13]], sharp: true, thin: true },
    { pts: [[54, 9], [50.5, 13]], sharp: true, thin: true },
    { pts: [[4, 26], [9, 27]], sharp: true, thin: true },
    { pts: [[60, 26], [55, 27]], sharp: true, thin: true },
  ],
  pencil: [
    { pts: [[43, 9], [55, 21], [27, 51], [14, 38]], closed: true, sharp: true },
    { pts: [[43, 9], [48, 3], [60, 15], [55, 21]], closed: true, sharp: true },
    { pts: [[14, 38], [8, 57], [27, 51]], closed: true, sharp: true },
    { pts: [[8, 57], [10.5, 50.5], [14, 54]], closed: true, sharp: true },
    { pts: [[49, 15], [19, 45]], sharp: true, thin: true },
    { pts: [[53, 10], [58, 6]], sharp: true, thin: true },
    { pts: [[3, 50], [6, 48]], sharp: true, thin: true },
  ],
  sneaker: [
    { pts: [[8, 42], [7.5, 29], [10, 22], [17, 21], [23, 27], [28, 19], [34, 16], [38, 24], [47, 29], [56, 34.5], [60, 40], [60, 44]] },
    { pts: [[5, 44.5], [60, 44], [60.5, 49], [53, 52], [11, 51.5], [5, 48]], closed: true },
    { pts: [[45, 44], [46, 38], [52, 35.5]], thin: true },
    { pts: [[27.5, 24], [33.5, 28]], sharp: true, thin: true },
    { pts: [[31.5, 19.5], [38, 24.5]], sharp: true, thin: true },
    { pts: [[16, 33], [16, 39]], sharp: true, thin: true },
    { pts: [[13, 36], [19, 36]], sharp: true, thin: true },
    { pts: [[11, 47.5], [18, 47.8]], sharp: true, thin: true },
    { pts: [[23, 47.8], [30, 47.5]], sharp: true, thin: true },
    { pts: [[35, 47.5], [42, 47.8]], sharp: true, thin: true },
  ],
  brush: [
    { pts: [[52, 4], [60, 12], [37, 36], [29, 28]], closed: true, sharp: true },
    { pts: [[29, 28], [37, 36], [33, 41], [23, 33]], closed: true, sharp: true },
    { pts: [[23, 33], [33, 41], [28, 49], [19, 56], [10, 58], [12, 50], [17, 40]], closed: true },
    { pts: [[5, 61], [10, 59.5], [15, 61.5], [21, 60]], thin: true },
    { pts: [[56, 8], [41, 24]], sharp: true, thin: true },
    { pts: [[26, 40], [16, 52]], sharp: true, thin: true },
  ],
  star: [
    { pts: star5(32, 33, 25), sharp: true },
    { pts: [[55, 7], [59, 3]], sharp: true, thin: true },
    { pts: [[8, 8], [5, 4]], sharp: true, thin: true },
    { pts: [[58, 46], [62, 48]], sharp: true, thin: true },
    { pts: [[4, 50], [8, 49]], sharp: true, thin: true },
  ],
  heart: [
    { pts: [[32, 56], [22, 47], [11, 36], [8, 24], [13, 15], [22, 12], [29, 18], [32, 24], [35, 18], [43, 12], [52, 15], [56, 24], [53, 36], [42, 47], [32, 56], [27, 51]] },
    { pts: [[14, 21], [16, 17]], sharp: true, thin: true },
    { pts: [[36, 32], [43, 25]], sharp: true, thin: true },
    { pts: [[33, 38], [41, 31]], sharp: true, thin: true },
  ],
}

export interface DoodleOut {
  d: string
  thin: boolean
}

export function doodlePaths(kind: DoodleKind, seed: number | string = 1): DoodleOut[] {
  const rng = mulberry32(hashSeed(`${kind}-${seed}`))
  return DOODLES[kind].map((s) => {
    const pts = jitter(s.pts, s.thin ? 0.45 : 0.7, rng)
    return {
      thin: !!s.thin,
      d: s.sharp ? poly(pts, s.closed) : smooth(pts, s.closed, 0.9),
    }
  })
}
