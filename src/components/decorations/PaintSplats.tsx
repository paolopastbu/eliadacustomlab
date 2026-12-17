import { cn } from '../../lib/cn'
import type { Tone } from '../../lib/tones'
import { Pop } from '../ui/Pop'
import { PaintBlot } from './PaintBlot'

export interface Splat {
  tone: Tone
  /** cambia la forma della macchia e degli schizzi */
  seed: number
  /** posizione e larghezza (classi Tailwind): la macchia è circa metà della larghezza */
  className: string
  r?: number
  splatter?: number
  delay?: number
  /** rotazione di partenza della comparsa (gradi) */
  from?: number
}

/**
 * Macchie di pittura sparse sul fondo di una sezione. Stanno sotto il contenuto
 * (z-index 1, il contenuto è a 2): nel peggiore dei casi finiscono dietro a un testo
 * o a una foto, mai sopra. Le posizioni sono in `src/data/splats.ts`.
 */
export function PaintSplats({ items }: { items: Splat[] }) {
  return (
    <>
      {items.map((s) => (
        <Pop
          key={s.seed}
          className={cn('pointer-events-none absolute z-[1]', s.className)}
          delay={s.delay ?? 0.3}
          from={s.from ?? -5}
        >
          <PaintBlot tone={s.tone} r={s.r ?? 34} seed={s.seed} splatter={s.splatter ?? 6} className="w-full" />
        </Pop>
      ))}
    </>
  )
}
