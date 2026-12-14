import { useLayoutEffect, useRef, useState } from 'react'

/** Misura il box di un elemento (usato per disegnare tratti a pixel reali, senza deformazioni). */
export function useElementSize<T extends Element>() {
  const ref = useRef<T | null>(null)
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      // offsetWidth/Height ignorano le rotazioni CSS degli antenati
      const w = (el as unknown as HTMLElement).offsetWidth || r.width
      const h = (el as unknown as HTMLElement).offsetHeight || r.height
      setSize((prev) => (Math.abs(prev.w - w) < 1 && Math.abs(prev.h - h) < 1 ? prev : { w, h }))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return [ref, size] as const
}
