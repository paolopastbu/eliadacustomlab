import { motion } from 'motion/react'
import { useMemo } from 'react'
import { useMotionOk } from '../../hooks/useMotionOk'
import { inkLinePath } from '../../lib/handDrawn'
import { cn } from '../../lib/cn'

interface Props {
  orientation?: 'h' | 'v'
  seed?: number
  /** spessore in px */
  thickness?: number
  delay?: number
  draw?: boolean
  className?: string
}

/**
 * Linea nera sottile, quasi dritta ma con le piccole irregolarità del tratto a mano.
 * Si "traccia" da un capo all'altro quando entra nello schermo.
 */
export function SectionDivider({ orientation = 'h', seed = 1, thickness = 2, delay = 0, draw = true, className }: Props) {
  const ok = useMotionOk()
  const vertical = orientation === 'v'
  const d = useMemo(() => inkLinePath(1000, seed, 0.9, vertical), [seed, vertical])

  const svg = (
    <svg
      aria-hidden="true"
      viewBox={vertical ? '0 0 6 1000' : '0 0 1000 6'}
      preserveAspectRatio="none"
      className="block h-full w-full overflow-visible"
    >
      <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={thickness} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  )

  const size = vertical ? { width: 6 } : { height: 6 }
  const cls = cn('pointer-events-none', className)

  if (!ok || !draw) {
    return (
      <div aria-hidden="true" className={cls} style={size}>
        {svg}
      </div>
    )
  }
  return (
    <motion.div
      aria-hidden="true"
      className={cls}
      style={{ ...size, transformOrigin: vertical ? 'top center' : 'left center' }}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.1, delay, ease: [0.55, 0.05, 0.3, 1] }}
    >
      {svg}
    </motion.div>
  )
}
