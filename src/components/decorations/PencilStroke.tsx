import { useMemo } from 'react'
import { pencilStrokes } from '../../lib/handDrawn'

interface Props {
  w?: number
  h?: number
  seed?: number
  passes?: number
  color?: string
  className?: string
  style?: React.CSSProperties
}

/** Segno di matita (grafite): più passate sottili con la grana della carta. */
export function PencilStroke({ w = 160, h = 18, seed = 6, passes = 3, color = '#2b2b2b', className, style }: Props) {
  const paths = useMemo(() => pencilStrokes(w, h, seed, passes), [w, h, seed, passes])
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ overflow: 'visible', aspectRatio: `${w} / ${h}`, ...style }}
      fill="none"
      strokeLinecap="round"
    >
      <g style={{ filter: 'url(#awas-pencil)' }} stroke={color} opacity={0.75}>
        {paths.map((d, i) => (
          <path key={i} d={d} strokeWidth={1.2 + (i % 2) * 0.5} />
        ))}
      </g>
    </svg>
  )
}
