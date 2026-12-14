import { motion } from 'motion/react'
import { useMotionOk } from '../../hooks/useMotionOk'

interface InkPathProps {
  d: string
  stroke?: string
  strokeWidth?: number
  fill?: string
  opacity?: number
  /** secondi di attesa prima che il tratto cominci a disegnarsi */
  delay?: number
  duration?: number
  /** false = tratto già visibile (nessuna animazione) */
  draw?: boolean
  /** se true parte subito al mount, altrimenti quando entra nel viewport */
  immediate?: boolean
}

/** Tracciato che si "disegna" (pathLength 0 → 1). Con reduced-motion è già disegnato. */
export function InkPath({
  d,
  stroke = 'var(--color-ink)',
  strokeWidth = 3,
  fill = 'none',
  opacity,
  delay = 0,
  duration = 0.9,
  draw = true,
  immediate = false,
}: InkPathProps) {
  const ok = useMotionOk()
  const common = {
    d,
    fill,
    stroke,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    opacity,
  }
  if (!ok || !draw) return <path {...common} />

  const transition = {
    pathLength: { duration, delay, ease: [0.55, 0.05, 0.3, 1] as [number, number, number, number] },
    opacity: { duration: 0.01, delay },
  }
  const from = { pathLength: 0, opacity: 0 }
  const to = { pathLength: 1, opacity: opacity ?? 1 }

  return immediate ? (
    <motion.path {...common} opacity={undefined} initial={from} animate={to} transition={transition} />
  ) : (
    <motion.path
      {...common}
      opacity={undefined}
      initial={from}
      whileInView={to}
      viewport={{ once: true, amount: 0.3 }}
      transition={transition}
    />
  )
}
