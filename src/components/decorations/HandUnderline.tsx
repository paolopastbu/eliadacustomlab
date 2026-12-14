import { useMemo } from 'react'
import { useElementSize } from '../../hooks/useElementSize'
import { underlineStrokes } from '../../lib/handDrawn'
import { cn } from '../../lib/cn'
import { InkPath } from './InkPath'

interface Props {
  seed?: number
  color?: string
  width?: number
  /** ampiezza dell'ondulazione */
  amp?: number
  delay?: number
  /** posizionamento CSS (default: appena sotto il testo) */
  className?: string
}

/** Sottolineatura a due passate: va dentro un contenitore `relative` (si adatta alla sua larghezza). */
export function HandUnderline({ seed = 3, color = 'var(--color-ink)', width = 3, amp = 3, delay = 0.2, className }: Props) {
  const [ref, { w }] = useElementSize<HTMLSpanElement>()
  const paths = useMemo(() => (w ? underlineStrokes(w, seed, amp) : []), [w, seed, amp])
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute left-0 right-0 block', className ?? '-bottom-3 h-4')}
    >
      {paths.length > 0 && (
        <svg width={w} height={18} viewBox={`0 0 ${w} 18`} className="overflow-visible" style={{ filter: 'url(#awas-rough)' }}>
          {paths.map((d, i) => (
            <InkPath key={i} d={d} stroke={color} strokeWidth={width * (i ? 0.8 : 1)} delay={delay + i * 0.35} duration={0.7} />
          ))}
        </svg>
      )}
    </span>
  )
}
