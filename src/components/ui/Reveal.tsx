import { motion } from 'motion/react'
import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useMotionOk } from '../../hooks/useMotionOk'

interface Props {
  children: ReactNode
  as?: 'div' | 'p' | 'li' | 'h2' | 'h3' | 'span' | 'figure' | 'blockquote'
  className?: string
  style?: CSSProperties
  delay?: number
  y?: number
  rotate?: number
  amount?: number
}

/** Comparsa al scroll: sale di pochi pixel e si raddrizza. Una volta sola, nessun movimento continuo. */
export function Reveal({ children, as = 'div', className, style, delay = 0, y = 22, rotate = 0, amount = 0.2 }: Props) {
  const ok = useMotionOk()
  if (!ok) {
    const Tag = as as ElementType
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.28, 1] }}
    >
      {children}
    </M>
  )
}
