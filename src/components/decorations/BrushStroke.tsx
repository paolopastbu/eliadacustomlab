import { useMemo } from 'react'
import { brushStrokePath, type BrushOpts } from '../../lib/handDrawn'
import { toneFill, type Tone } from '../../lib/tones'

interface Props extends BrushOpts {
  tone?: Tone
  /** dimensioni di disegno (il rapporto è mantenuto, la larghezza reale la decide className) */
  w?: number
  h?: number
  seed?: number
  /** pennellata "a secco" con setole visibili */
  dry?: boolean
  opacity?: number
  className?: string
  style?: React.CSSProperties
}

/** Pennellata piena, con estremità irregolari e setole a secco. */
export function BrushStroke({
  tone = 'yellow',
  w = 320,
  h = 64,
  seed = 5,
  dry = true,
  opacity = 1,
  className,
  style,
  ...opts
}: Props) {
  const d = useMemo(() => brushStrokePath(w, h, seed, opts), [w, h, seed, opts.waves, opts.wave, opts.taper, opts.ragged]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ overflow: 'visible', aspectRatio: `${w} / ${h}`, ...style }}
    >
      <path d={d} fill={toneFill[tone]} opacity={opacity} style={{ filter: dry ? 'url(#awas-dry)' : 'url(#awas-rough)' }} />
    </svg>
  )
}
