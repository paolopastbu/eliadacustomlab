import { useMemo } from 'react'
import { blobPath, splatterDots } from '../../lib/handDrawn'
import { toneFill, type Tone } from '../../lib/tones'

interface Props {
  tone?: Tone
  r?: number
  seed?: number
  splatter?: number
  className?: string
  style?: React.CSSProperties
}

/** Macchia di colore con qualche schizzo intorno. */
export function PaintBlot({ tone = 'pink', r = 50, seed = 9, splatter = 6, className, style }: Props) {
  const { d, dots, size } = useMemo(() => {
    const dots = splatterDots(r, seed, splatter)
    return { d: blobPath(r, seed), dots, size: r * 2 }
  }, [r, seed, splatter])
  const pad = r * 1.1
  return (
    <svg
      aria-hidden="true"
      data-blot=""
      viewBox={`${-pad} ${-pad} ${size + pad * 2} ${size + pad * 2}`}
      className={className}
      style={{ overflow: 'visible', filter: 'url(#awas-rough)', ...style }}
    >
      <path d={d} fill={toneFill[tone]} />
      {dots.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={toneFill[tone]} />
      ))}
    </svg>
  )
}
