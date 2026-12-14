import { useMemo } from 'react'
import { arrowShape } from '../../lib/handDrawn'
import { InkPath } from './InkPath'

interface Props {
  w?: number
  h?: number
  seed?: number
  curve?: number
  color?: string
  strokeWidth?: number
  delay?: number
  /** specchia orizzontalmente (freccia verso sinistra) */
  flip?: boolean
  /** ruota in verticale (freccia verso l'alto) */
  flipY?: boolean
  className?: string
  style?: React.CSSProperties
}

/** Freccia a pennarello, curva e un po' storta. Di default da alto-sinistra a basso-destra. */
export function HandArrow({
  w = 110,
  h = 70,
  seed = 4,
  curve = 0.35,
  color = 'var(--color-ink)',
  strokeWidth = 2.6,
  delay = 0,
  flip = false,
  flipY = false,
  className,
  style,
}: Props) {
  const a = useMemo(() => arrowShape(w, h, seed, curve), [w, h, seed, curve])
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{
        overflow: 'visible',
        aspectRatio: `${w} / ${h}`,
        transform: `scale(${flip ? -1 : 1}, ${flipY ? -1 : 1})`,
        filter: 'url(#awas-rough)',
        ...style,
      }}
    >
      <InkPath d={a.shaft} stroke={color} strokeWidth={strokeWidth} delay={delay} duration={0.7} />
      {a.head.map((d, i) => (
        <InkPath key={i} d={d} stroke={color} strokeWidth={strokeWidth} delay={delay + 0.6 + i * 0.12} duration={0.25} />
      ))}
    </svg>
  )
}
