import { cn } from '../../lib/cn'

interface Props {
  children: React.ReactNode
  rotate?: number
  className?: string
  style?: React.CSSProperties
  as?: 'span' | 'p' | 'div'
}

/** Annotazione scritta a penna, breve e discreta. */
export function Note({ children, rotate = -3, className, style, as: Tag = 'span' }: Props) {
  return (
    <Tag
      className={cn('type-note inline-block whitespace-nowrap text-[1.35rem] md:text-[1.7rem]', className)}
      style={{ rotate: `${rotate}deg`, ...style }}
    >
      {children}
    </Tag>
  )
}
