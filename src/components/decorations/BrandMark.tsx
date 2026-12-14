import { useMemo } from 'react'
import { flowerShape, loopPath } from '../../lib/handDrawn'

/** Piccolo fiore scarabocchiato per il logo: solo contorno nero, centro a spirale. */
export function BrandMark({ className }: { className?: string }) {
  const f = useMemo(() => flowerShape('daisy', 11), [])
  const spiral = useMemo(() => loopPath(26, 26, 5, { turns: 2.6, drift: 0.6, wobble: 0.05, steps: 40, ox: 37, oy: 37 }), [])
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="var(--color-ink)"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ overflow: 'visible' }}
    >
      <g strokeWidth={3.4}>
        {f.petals.map((d, i) => (
          <path key={i} d={d} />
        ))}
        <path d={spiral} strokeWidth={3} />
      </g>
    </svg>
  )
}
