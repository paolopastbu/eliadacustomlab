import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { useMotionOk } from '../../hooks/useMotionOk'

interface Props {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  /** rotazione di partenza (gradi) */
  from?: number
}

/** Comparsa leggera per le decorazioni: scala e ruota appena, una volta sola. */
export function Pop({ children, className, style, delay = 0, from = -7 }: Props) {
  const ok = useMotionOk()
  if (!ok)
    return (
      <div className={className} style={style} aria-hidden="true">
        {children}
      </div>
    )
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.82, rotate: from }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 0.8, 0.28, 1] }}
    >
      {children}
    </motion.div>
  )
}
