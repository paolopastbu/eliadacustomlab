import { useMemo } from 'react'
import { useElementSize } from '../../hooks/useElementSize'
import { loopPath } from '../../lib/handDrawn'
import { cn } from '../../lib/cn'
import { InkPath } from './InkPath'

interface Props {
  /** Cambia la forma dei tratti (deterministico). */
  seed?: number
  /** Numero di giri tracciati (1 o 2). */
  strokes?: 1 | 2
  color?: string
  width?: number
  /** Quanto il cerchio esce dal contenitore: valore CSS `inset` (negativo = fuori). */
  inset?: string
  delay?: number
  duration?: number
  immediate?: boolean
  className?: string
}

/**
 * Cerchio irregolare disegnato a mano, indipendente dal testo.
 * Va posizionato dentro un contenitore `relative`: si adatta alle sue dimensioni
 * e si ridisegna a pixel reali (nessuna deformazione dello spessore).
 */
export function HandDrawnCircle({
  seed = 7,
  strokes = 2,
  color = 'var(--color-ink)',
  width = 3,
  inset = '-26% -7%',
  delay = 0.7,
  duration = 1.05,
  immediate = false,
  className,
}: Props) {
  const [ref, { w, h }] = useElementSize<HTMLSpanElement>()

  const paths = useMemo(() => {
    if (!w || !h) return []
    const all = [
      loopPath(w, h, seed, { turns: 1.1, wobble: 0.03, drift: 0.06, dir: 1 }),
      loopPath(w * 0.965, h * 0.93, seed + 17, {
        turns: 1.07,
        wobble: 0.04,
        drift: -0.07,
        dir: 1,
        ox: w * 0.0175,
        oy: h * 0.035,
      }),
    ]
    return all.slice(0, strokes)
  }, [w, h, seed, strokes])

  return (
    <span ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute block', className)} style={{ inset }}>
      {paths.length > 0 && (
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          className="absolute inset-0 overflow-visible"
          style={{ filter: 'url(#awas-rough)' }}
        >
          {paths.map((d, i) => (
            <InkPath
              key={i}
              d={d}
              stroke={color}
              strokeWidth={width * (i ? 0.85 : 1)}
              delay={delay + i * duration * 0.55}
              duration={duration}
              immediate={immediate}
            />
          ))}
        </svg>
      )}
    </span>
  )
}
