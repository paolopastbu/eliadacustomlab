import { useMemo } from 'react'
import { hashSeed, mulberry32, tapePath } from '../../lib/handDrawn'

type TapeTone = 'cream' | 'lime' | 'pink' | 'kraft'

const FILL: Record<TapeTone, string> = {
  cream: 'rgba(255, 243, 190, 0.84)',
  lime: 'rgba(220, 236, 130, 0.8)',
  pink: 'rgba(255, 205, 242, 0.82)',
  kraft: 'rgba(226, 200, 152, 0.86)',
}

interface Props {
  tone?: TapeTone
  w?: number
  h?: number
  seed?: number
  /** rotazione in gradi (applicata con la proprietà CSS `rotate`) */
  rotate?: number
  className?: string
  style?: React.CSSProperties
}

/** Striscia di nastro di carta con estremità strappate e fibre. Per fissare foto e angoli. */
export function MaskingTape({ tone = 'cream', w = 130, h = 40, seed = 1, rotate = 0, className, style }: Props) {
  const { d, fibers } = useMemo(() => {
    const rng = mulberry32(hashSeed(`tape-${seed}`))
    const fibers = Array.from({ length: 7 }, () => {
      const y = 3 + rng() * (h - 6)
      const x0 = w * (0.08 + rng() * 0.3)
      const x1 = x0 + w * (0.25 + rng() * 0.4)
      return `M${x0.toFixed(1)} ${y.toFixed(1)}L${x1.toFixed(1)} ${(y + (rng() - 0.5) * 2).toFixed(1)}`
    })
    return { d: tapePath(w, h, hashSeed(`tp-${seed}`)), fibers }
  }, [w, h, seed])

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ overflow: 'visible', aspectRatio: `${w} / ${h}`, rotate: `${rotate}deg`, ...style }}
    >
      <path d={d} fill={FILL[tone]} stroke="rgba(9,9,9,0.13)" strokeWidth={0.8} style={{ filter: 'url(#awas-tape)' }} />
      <g stroke="rgba(255,255,255,0.5)" strokeWidth={0.8} strokeLinecap="round" fill="none">
        {fibers.map((f, i) => (
          <path key={i} d={f} />
        ))}
      </g>
    </svg>
  )
}
