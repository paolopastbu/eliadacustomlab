import { useMemo } from 'react'
import { sparkleStrokes, starStroke } from '../../lib/handDrawn'
import { toneFill, type Tone } from '../../lib/tones'
import { InkPath } from './InkPath'

interface Props {
  kind?: 'five' | 'spark'
  size?: number
  seed?: number
  /** colore di riempimento (solo "five") */
  fillTone?: Tone | null
  color?: string
  strokeWidth?: number
  delay?: number
  className?: string
  style?: React.CSSProperties
}

/** Stellina a pennarello: pentagramma tracciato di seguito oppure scintilla a croce. */
export function HandStar({
  kind = 'five',
  size = 44,
  seed = 8,
  fillTone = null,
  color = 'var(--color-ink)',
  strokeWidth = 2.6,
  delay = 0,
  className,
  style,
}: Props) {
  const five = useMemo(() => (kind === 'five' ? starStroke(size, seed) : ''), [kind, size, seed])
  const spark = useMemo(() => (kind === 'spark' ? sparkleStrokes(size, seed) : []), [kind, size, seed])
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={{ overflow: 'visible', filter: 'url(#awas-rough)', ...style }}
    >
      {kind === 'five' ? (
        <>
          {fillTone && <path d={five} fill={toneFill[fillTone]} stroke="none" transform="translate(2.5 3)" />}
          <InkPath d={five} stroke={color} strokeWidth={strokeWidth} delay={delay} duration={0.8} />
        </>
      ) : (
        spark.map((d, i) => (
          <InkPath key={i} d={d} stroke={color} strokeWidth={strokeWidth} delay={delay + i * 0.14} duration={0.4} />
        ))
      )}
    </svg>
  )
}
