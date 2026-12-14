import { useMemo } from 'react'
import { scribblePath, type ScribbleKind } from '../../lib/handDrawn'
import { toneFill, type Tone } from '../../lib/tones'
import { InkPath } from './InkPath'

interface Props {
  kind?: ScribbleKind
  tone?: Tone
  w?: number
  h?: number
  seed?: number
  strokeWidth?: number
  /** secondo colore, tratto sovrapposto leggermente spostato (effetto "fuori registro") */
  tone2?: Tone
  draw?: boolean
  delay?: number
  className?: string
  style?: React.CSSProperties
}

/** Scarabocchio a pennarello (zigzag, riccioli, spirale, onda). */
export function Scribble({
  kind = 'zigzag',
  tone = 'lime',
  tone2,
  w = 180,
  h = 70,
  seed = 2,
  strokeWidth = 9,
  draw = true,
  delay = 0,
  className,
  style,
}: Props) {
  const d = useMemo(() => scribblePath(w, h, seed, kind), [w, h, seed, kind])
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ overflow: 'visible', aspectRatio: `${w} / ${h}`, ...style }}
    >
      <g style={{ filter: 'url(#awas-dry)' }}>
        {tone2 && (
          <g transform="translate(5 6)">
            <InkPath d={d} stroke={toneFill[tone2]} strokeWidth={strokeWidth} draw={draw} delay={delay + 0.15} />
          </g>
        )}
        <InkPath d={d} stroke={toneFill[tone]} strokeWidth={strokeWidth} draw={draw} delay={delay} />
      </g>
    </svg>
  )
}
