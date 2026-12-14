import { useMemo } from 'react'
import { flowerShape, type FlowerVariant } from '../../lib/handDrawn'
import { toneDeep, toneFill, type Tone } from '../../lib/tones'

interface Props {
  variant?: FlowerVariant
  seed?: number
  /** colore dei petali */
  tone?: Tone
  /** colore dei dettagli centrali (default: inchiostro) */
  accent?: string
  className?: string
  style?: React.CSSProperties
}

/** Fiore disegnato a mano: petali pieni con contorno più scuro, nervature e centro scarabocchiato. */
export function HandDrawnFlower({ variant = 'bloom', seed = 3, tone = 'lime', accent, className, style }: Props) {
  const f = useMemo(() => flowerShape(variant, seed), [variant, seed])
  const fill = toneFill[tone]
  const deep = toneDeep[tone]
  const ink = accent ?? 'var(--color-ink)'
  return (
    <svg
      aria-hidden="true"
      viewBox={f.viewBox}
      className={className}
      style={{ overflow: 'visible', filter: 'url(#awas-rough)', ...style }}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {f.stem && <path d={f.stem} stroke={deep} strokeWidth={3.4} />}
      {f.leaves?.map((d, i) => (
        <path key={`l${i}`} d={d} fill={fill} stroke={deep} strokeWidth={2} />
      ))}
      {f.petals.map((d, i) => (
        <path key={`p${i}`} d={d} fill={fill} stroke={deep} strokeWidth={2.2} />
      ))}
      {f.inner.map((d, i) => (
        <path key={`i${i}`} d={d} stroke={deep} strokeWidth={1.4} opacity={0.9} />
      ))}
      {f.center && <path d={f.center} stroke={ink} strokeWidth={1.8} />}
    </svg>
  )
}
