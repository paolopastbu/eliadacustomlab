/**
 * Generatori procedurali di tratti "disegnati a mano".
 *
 * Tutto è deterministico (seed) così il rendering è identico a ogni caricamento
 * e non cambia tra un re-render e l'altro. Nessuna dipendenza dal DOM: questo
 * file è usato anche dagli script Node (es. generazione dei placeholder).
 */

export type Pt = [number, number]
export type Rng = () => number

/* ------------------------------------------------------------------ *
 *  Numeri pseudo-casuali
 * ------------------------------------------------------------------ */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashSeed(input: string | number): number {
  const s = String(input)
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const rand = (rng: Rng, min: number, max: number) => min + (max - min) * rng()
const r1 = (n: number) => Math.round(n * 10) / 10

/* ------------------------------------------------------------------ *
 *  Costruzione dei path
 * ------------------------------------------------------------------ */

/** Spline Catmull-Rom → cubiche di Bézier. `k` regola la "morbidezza" (1 = standard). */
export function smooth(pts: Pt[], closed = false, k = 1): string {
  const n = pts.length
  if (n === 0) return ''
  if (n === 1) return `M${r1(pts[0][0])} ${r1(pts[0][1])}`
  const at = (i: number): Pt => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))])
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`
  const segs = closed ? n : n - 1
  for (let i = 0; i < segs; i++) {
    const p0 = at(i - 1)
    const p1 = at(i)
    const p2 = at(i + 1)
    const p3 = at(i + 2)
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * k
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * k
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * k
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * k
    d += `C${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${r1(p2[0])} ${r1(p2[1])}`
  }
  return closed ? d + 'Z' : d
}

export function poly(pts: Pt[], closed = false): string {
  if (!pts.length) return ''
  return 'M' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L') + (closed ? 'Z' : '')
}

export function rotatePt(p: Pt, c: Pt, a: number): Pt {
  const s = Math.sin(a)
  const co = Math.cos(a)
  const dx = p[0] - c[0]
  const dy = p[1] - c[1]
  return [c[0] + dx * co - dy * s, c[1] + dx * s + dy * co]
}

export function jitter(pts: Pt[], amt: number, rng: Rng): Pt[] {
  return pts.map(([x, y]) => [x + (rng() - 0.5) * 2 * amt, y + (rng() - 0.5) * 2 * amt] as Pt)
}

/* ------------------------------------------------------------------ *
 *  Cerchi irregolari (a spirale, con sovrapposizione finale)
 * ------------------------------------------------------------------ */
export interface LoopOpts {
  turns?: number
  wobble?: number
  drift?: number
  start?: number
  steps?: number
  tilt?: number
  dir?: 1 | -1
  /** spostamento del cerchio dentro il suo sistema di coordinate */
  ox?: number
  oy?: number
}

/** Ellisse a mano libera inscritta in w×h: parte da un punto, gira più di 360° e non si chiude mai esattamente. */
export function loopPath(w: number, h: number, seed: number, o: LoopOpts = {}): string {
  const rng = mulberry32(seed)
  const turns = o.turns ?? 1.12
  const wobble = o.wobble ?? 0.035
  const drift = o.drift ?? 0.07
  const steps = o.steps ?? 46
  const tilt = o.tilt ?? (rng() - 0.5) * 0.07
  const start = o.start ?? -Math.PI * 0.55 + (rng() - 0.5) * 0.7
  const dir = o.dir ?? (rng() > 0.5 ? 1 : -1)
  const cx = w / 2
  const cy = h / 2
  const ph = [rng() * 6.28, rng() * 6.28, rng() * 6.28]
  const total = Math.PI * 2 * turns
  const pts: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = start + dir * total * t
    const k =
      1 +
      wobble * (Math.sin(2 * a + ph[0]) * 0.7 + Math.sin(3 * a + ph[1]) * 0.5 + Math.sin(5 * a + ph[2]) * 0.25) +
      drift * (t - 0.5) * 2 +
      (rng() - 0.5) * wobble * 0.5
    const q = rotatePt([cx + (w / 2) * k * Math.cos(a), cy + (h / 2) * k * Math.sin(a)], [cx, cy], tilt)
    pts.push([q[0] + (o.ox ?? 0), q[1] + (o.oy ?? 0)])
  }
  return smooth(pts)
}

/* ------------------------------------------------------------------ *
 *  Fiori
 * ------------------------------------------------------------------ */
export type FlowerVariant = 'bloom' | 'daisy' | 'stemmed' | 'tulip'

export interface FlowerShape {
  viewBox: string
  petals: string[]
  center: string
  inner: string[]
  stem?: string
  leaves?: string[]
}

function petalPoints(len: number, wid: number, rng: Rng): Pt[] {
  const j = (a: number) => a * (0.88 + rng() * 0.24)
  return [
    [len * 0.1, 0],
    [len * 0.32, -wid * j(0.85)],
    [len * 0.72, -wid * j(1)],
    [len * j(1), -wid * 0.28],
    [len * j(1.04), wid * 0.08],
    [len * 0.74, wid * j(1)],
    [len * 0.34, wid * j(0.85)],
  ]
}

export function flowerShape(variant: FlowerVariant, seed: number): FlowerShape {
  const rng = mulberry32(seed)
  const build = (cx: number, cy: number, R: number, n: number, narrow: number, spin: number) => {
    const petals: string[] = []
    const inner: string[] = []
    for (let i = 0; i < n; i++) {
      const th = spin + (Math.PI * 2 * i) / n + (rng() - 0.5) * 0.28
      const len = R * (0.82 + rng() * 0.2)
      const wid = R * narrow * (0.9 + rng() * 0.25)
      const pts = petalPoints(len, wid, rng).map((p) => {
        const q = rotatePt([p[0] + cx, p[1] + cy], [cx, cy], th)
        return q
      })
      petals.push(smooth(pts, true))
      // nervatura interna del petalo
      const a: Pt = rotatePt([cx + len * 0.22, cy], [cx, cy], th)
      const b: Pt = rotatePt([cx + len * (0.6 + rng() * 0.2), cy + (rng() - 0.5) * wid * 0.3], [cx, cy], th)
      inner.push(smooth([a, [(a[0] + b[0]) / 2 + (rng() - 0.5) * 3, (a[1] + b[1]) / 2 + (rng() - 0.5) * 3], b]))
    }
    const cs = R * 0.36
    const center = loopPath(cs, cs, seed + 7, {
      turns: 1.8,
      wobble: 0.05,
      drift: 0.5,
      steps: 28,
      ox: cx - cs / 2,
      oy: cy - cs / 2,
    })
    return { petals, inner, center }
  }

  if (variant === 'daisy') {
    const f = build(50, 50, 46, 12 + Math.floor(rng() * 3), 0.17, rng() * 6)
    return { viewBox: '0 0 100 100', petals: f.petals, inner: f.inner, center: f.center }
  }

  if (variant === 'stemmed') {
    const f = build(52, 40, 34, 6, 0.4, rng() * 6)
    const stem = smooth(
      [
        [52, 74],
        [49 + rng() * 4, 100],
        [55 - rng() * 5, 128],
        [50 + rng() * 4, 158],
      ],
      false,
    )
    const leaf = (side: 1 | -1, y: number): string => {
      const x0 = 52
      const pts: Pt[] = [
        [x0, y],
        [x0 + side * 14, y - 12 - rng() * 4],
        [x0 + side * 32, y - 16 - rng() * 5],
        [x0 + side * 38, y - 8],
        [x0 + side * 24, y + 2 + rng() * 3],
        [x0 + side * 8, y + 4],
      ]
      return smooth(pts, true)
    }
    return {
      viewBox: '0 0 104 160',
      petals: f.petals,
      inner: f.inner,
      center: f.center,
      stem,
      leaves: [leaf(-1, 118), leaf(1, 96)],
    }
  }

  if (variant === 'tulip') {
    // corolla a tre punte su stelo
    const mk = (dx: number, tilt: number, h: number): string => {
      const pts: Pt[] = [
        [50 + dx * 0.4, 66],
        [38 + dx, 50],
        [36 + dx + tilt, 30],
        [44 + dx + tilt * 1.2, 12 - h],
        [52 + dx + tilt * 0.8, 30],
        [62 + dx * 0.9, 48],
      ]
      return smooth(pts, true)
    }
    const petals = [mk(-9, -3, 4), mk(9, 3, 2), mk(0, 0, 8)]
    return {
      viewBox: '0 0 100 150',
      petals,
      inner: [smooth([[50, 60], [48, 40], [51, 22]])],
      center: '',
      stem: smooth([[50, 66], [52, 96], [47, 124], [50, 148]]),
      leaves: [
        smooth(
          [
            [50, 128],
            [34, 112],
            [20, 108],
            [26, 122],
            [40, 130],
          ],
          true,
        ),
      ],
    }
  }

  // bloom (default): 5–6 petali tondi
  const f = build(50, 50, 46, 5 + Math.floor(rng() * 2), 0.42, rng() * 6)
  return { viewBox: '0 0 100 100', petals: f.petals, inner: f.inner, center: f.center }
}

/* ------------------------------------------------------------------ *
 *  Pennellate (forme piene; la texture "a secco" la dà un filtro SVG)
 * ------------------------------------------------------------------ */
export interface BrushOpts {
  waves?: number
  wave?: number
  taper?: number
  ragged?: number
}

export function brushStrokePath(w: number, h: number, seed: number, o: BrushOpts = {}): string {
  const rng = mulberry32(seed)
  const n = 16
  const waves = o.waves ?? 1.2
  const wave = (o.wave ?? 0.18) * h
  const taper = o.taper ?? 0.55
  const ragged = (o.ragged ?? 0.1) * h
  const ph = rng() * 6.28
  const top: Pt[] = []
  const bot: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const u = i / n
    const spine = h / 2 + wave * Math.sin(u * Math.PI * 2 * waves + ph) * (0.4 + 0.6 * Math.sin(Math.PI * u))
    const profile = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u * 0.94 + 0.03))), taper)
    const th = h * (0.46 + 0.54 * profile) * (0.82 + rng() * 0.3)
    const x = u * w
    top.push([x + (rng() - 0.5) * ragged, spine - th / 2])
    bot.push([x + (rng() - 0.5) * ragged, spine + th / 2])
  }
  // estremità irregolari: la pennellata finisce "a ventaglio"
  top[0][0] -= ragged * 0.4
  bot[0][0] += ragged * 0.6
  top[n][0] += ragged * 0.6
  bot[n][0] -= ragged * 0.3
  return smooth([...top, ...bot.reverse()], true, 0.85)
}

/* ------------------------------------------------------------------ *
 *  Scarabocchi
 * ------------------------------------------------------------------ */
export type ScribbleKind = 'zigzag' | 'loops' | 'spiral' | 'wave'

export function scribblePath(w: number, h: number, seed: number, kind: ScribbleKind = 'zigzag'): string {
  const rng = mulberry32(seed)
  if (kind === 'zigzag') {
    const n = 7 + Math.floor(rng() * 3)
    const pts: Pt[] = []
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const up = i % 2 === 0
      pts.push([u * w + (rng() - 0.5) * (w / n) * 0.5, (up ? 0.08 : 0.92) * h + (rng() - 0.5) * h * 0.14])
    }
    return poly(pts)
  }
  if (kind === 'loops') {
    const loops = 5 + Math.floor(rng() * 2)
    const R = h * 0.42
    const c = (w - R * 2) / loops
    const pts: Pt[] = []
    const steps = loops * 14
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * loops * Math.PI * 2
      const x = R + (c * t) / (Math.PI * 2) - R * Math.sin(t) * 1.15
      const y = h / 2 - R * Math.cos(t) * (0.92 + rng() * 0.16)
      pts.push([x + (rng() - 0.5) * 1.2, y])
    }
    return smooth(pts, false, 0.9)
  }
  if (kind === 'spiral') {
    const pts: Pt[] = []
    const turns = 3.2
    const steps = 54
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const a = t * turns * Math.PI * 2
      const r = t * 0.5 * Math.min(w, h) * (0.96 + rng() * 0.08)
      pts.push([w / 2 + r * Math.cos(a), h / 2 + r * Math.sin(a)])
    }
    return smooth(pts)
  }
  // wave
  const pts: Pt[] = []
  const n = 9
  for (let i = 0; i <= n; i++) {
    const u = i / n
    pts.push([u * w, h / 2 + Math.sin(u * Math.PI * 2 * 2.2) * h * 0.36 + (rng() - 0.5) * h * 0.1])
  }
  return smooth(pts)
}

/* ------------------------------------------------------------------ *
 *  Stelline, frecce, sottolineature, macchie
 * ------------------------------------------------------------------ */
export function starStroke(size: number, seed: number): string {
  const rng = mulberry32(seed)
  const c = size / 2
  const R = size * 0.46
  const pts: Pt[] = []
  // pentagramma tracciato di seguito, con una piccola sbavatura finale
  for (let k = 0; k <= 5; k++) {
    const a = -Math.PI / 2 + ((Math.PI * 2) / 5) * ((k * 2) % 5) + (rng() - 0.5) * 0.08
    const r = R * (0.94 + rng() * 0.12)
    pts.push([c + r * Math.cos(a), c + r * Math.sin(a)])
  }
  const last = pts[pts.length - 1]
  pts[pts.length - 1] = [last[0] + (rng() - 0.3) * R * 0.2, last[1] - R * 0.18]
  return poly(pts)
}

export function sparkleStrokes(size: number, seed: number): string[] {
  const rng = mulberry32(seed)
  const c = size / 2
  const L = size * 0.46
  const j = () => (rng() - 0.5) * size * 0.05
  return [
    smooth([[c + j(), c - L], [c + j() * 0.5, c], [c + j(), c + L]]),
    smooth([[c - L, c + j()], [c, c + j() * 0.5], [c + L, c + j()]]),
    smooth([[c - L * 0.45, c - L * 0.45], [c, c], [c + L * 0.45, c + L * 0.45]]),
  ]
}

export function arrowShape(w: number, h: number, seed: number, curve = 0.35) {
  const rng = mulberry32(seed)
  const from: Pt = [w * 0.04, h * (0.2 + rng() * 0.1)]
  const to: Pt = [w * 0.94, h * (0.78 + rng() * 0.1)]
  const mid: Pt = [(from[0] + to[0]) / 2 - h * curve * 0.4, (from[1] + to[1]) / 2 - h * curve]
  const q1: Pt = [from[0] + (mid[0] - from[0]) * 0.55 + (rng() - 0.5) * 4, from[1] + (mid[1] - from[1]) * 0.55]
  const q2: Pt = [mid[0] + (to[0] - mid[0]) * 0.45, mid[1] + (to[1] - mid[1]) * 0.45 + (rng() - 0.5) * 4]
  const shaft = smooth([from, q1, mid, q2, to])
  const ang = Math.atan2(to[1] - q2[1], to[0] - q2[0])
  const hl = Math.min(w, h) * 0.26
  const h1: Pt = [to[0] - hl * Math.cos(ang - 0.5), to[1] - hl * Math.sin(ang - 0.5)]
  const h2: Pt = [to[0] - hl * Math.cos(ang + 0.55), to[1] - hl * Math.sin(ang + 0.55)]
  return {
    shaft,
    head: [smooth([h1, [(h1[0] + to[0]) / 2 + 1, (h1[1] + to[1]) / 2 - 1], to]), smooth([h2, [(h2[0] + to[0]) / 2, (h2[1] + to[1]) / 2 + 1], to])],
  }
}

/** Due passate di pennarello, la seconda più corta e leggermente spostata. */
export function underlineStrokes(w: number, seed: number, amp = 4): string[] {
  const rng = mulberry32(seed)
  const mk = (x0: number, x1: number, y: number, a: number): string => {
    const n = 7
    const pts: Pt[] = []
    for (let i = 0; i <= n; i++) {
      const u = i / n
      pts.push([x0 + (x1 - x0) * u, y + Math.sin(u * Math.PI * 1.6 + rng() * 2) * a + (rng() - 0.5) * a * 0.8])
    }
    return smooth(pts)
  }
  return [mk(0, w, amp * 1.4, amp), mk(w * (0.05 + rng() * 0.06), w * (0.88 + rng() * 0.08), amp * 3.1, amp * 0.8)]
}

export function blobPath(r: number, seed: number, n = 9, irregularity = 0.28): string {
  const rng = mulberry32(seed)
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + (rng() - 0.5) * 0.3
    const rr = r * (1 - irregularity / 2 + rng() * irregularity)
    pts.push([r + rr * Math.cos(a), r + rr * Math.sin(a)])
  }
  return smooth(pts, true)
}

export function splatterDots(r: number, seed: number, count = 6): { cx: number; cy: number; r: number }[] {
  const rng = mulberry32(seed + 99)
  const out: { cx: number; cy: number; r: number }[] = []
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2
    const d = r * (1.15 + rng() * 0.75)
    out.push({ cx: r + d * Math.cos(a), cy: r + d * Math.sin(a), r: r * (0.05 + rng() * 0.12) })
  }
  return out
}

/** Tratto di matita: più passate sottili, quasi parallele. */
export function pencilStrokes(w: number, h: number, seed: number, passes = 3): string[] {
  const rng = mulberry32(seed)
  const out: string[] = []
  for (let p = 0; p < passes; p++) {
    const n = 8
    const pts: Pt[] = []
    const off = (p - (passes - 1) / 2) * (h / Math.max(passes, 2)) * 0.5
    const x0 = rng() * w * 0.06
    const x1 = w * (0.9 + rng() * 0.1)
    for (let i = 0; i <= n; i++) {
      const u = i / n
      pts.push([x0 + (x1 - x0) * u, h / 2 + off + Math.sin(u * 3 + p) * h * 0.14 + (rng() - 0.5) * h * 0.18])
    }
    out.push(smooth(pts, false, 0.7))
  }
  return out
}

/* ------------------------------------------------------------------ *
 *  Nastro adesivo: rettangolo con estremità strappate a zig-zag
 * ------------------------------------------------------------------ */
export function tapePath(w: number, h: number, seed: number): string {
  const rng = mulberry32(seed)
  const jag = h * 0.14
  const steps = Math.max(5, Math.round(h / 4))
  const left: Pt[] = []
  const right: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const y = (h * i) / steps
    left.push([(i % 2 ? 0 : jag) + (rng() - 0.5) * jag * 0.9, y])
    right.push([w - (i % 2 ? jag : 0) + (rng() - 0.5) * jag * 0.9, y])
  }
  const top: Pt[] = [
    [w * 0.35, (rng() - 0.5) * 1.2],
    [w * 0.7, (rng() - 0.5) * 1.2],
  ]
  const bottom: Pt[] = [
    [w * 0.7, h + (rng() - 0.5) * 1.2],
    [w * 0.35, h + (rng() - 0.5) * 1.2],
  ]
  return poly([...left.slice(0, 1), ...top, ...right, ...bottom, ...left.slice().reverse().slice(0, -1)], true)
}

/* ------------------------------------------------------------------ *
 *  Linee sottili nere (cornici editoriali): quasi dritte ma "vive"
 * ------------------------------------------------------------------ */
export function inkLinePath(length: number, seed: number, dev = 0.7, vertical = false): string {
  const rng = mulberry32(seed)
  const pts: Pt[] = []
  const n = Math.max(6, Math.round(length / 90))
  let y = 3
  for (let i = 0; i <= n; i++) {
    y += (rng() - 0.5) * dev
    y = Math.max(3 - dev * 1.4, Math.min(3 + dev * 1.4, y))
    pts.push(vertical ? [y, (length * i) / n] : [(length * i) / n, y])
  }
  return smooth(pts, false, 0.8)
}
