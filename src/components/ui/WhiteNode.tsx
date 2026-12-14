import { cn } from '../../lib/cn'

/** Cerchio bianco con bordo nero (nodo dove le linee si incontrano), appena irregolare. */
export function WhiteNode({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      className={cn('block aspect-square border-2 border-ink bg-white', className)}
      style={{
        width: 'clamp(2.1rem, 3.9vw, 3.5rem)',
        borderRadius: '48% 52% 50% 50% / 52% 47% 53% 48%',
        ...style,
      }}
    />
  )
}
