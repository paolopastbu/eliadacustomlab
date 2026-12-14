import { responsiveSources, asset } from '../../lib/assets'
import { cn } from '../../lib/cn'

interface Props {
  src: string
  alt: string
  /** rapporto larghezza/altezza del riquadro, es. "4 / 5". Con `fill` riempie il genitore. */
  ratio?: string
  fill?: boolean
  /** immagine above-the-fold: niente lazy-loading, priorità alta */
  priority?: boolean
  /** attributo sizes per le versioni responsive */
  sizes?: string
  /** dimensioni intrinseche per evitare layout shift (le legge dal manifest se esiste) */
  width?: number
  height?: number
  fit?: 'cover' | 'contain'
  position?: string
  placeholder?: boolean
  className?: string
  imgClassName?: string
}

/**
 * Fotografia con <picture> (AVIF → WebP → originale), lazy-loading e dimensioni
 * riservate. Se esiste il manifest generato da `npm run images:optimize`
 * usa le versioni responsive, altrimenti il file così com'è.
 */
export function Photo({
  src,
  alt,
  ratio,
  fill = false,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  width,
  height,
  fit = 'cover',
  position = 'center',
  placeholder = false,
  className,
  imgClassName,
}: Props) {
  const r = responsiveSources(src)
  const w = r?.width ?? width
  const h = r?.height ?? height
  const img = (
    <img
      src={r?.fallback ?? asset(src)}
      alt={alt}
      width={w}
      height={h}
      sizes={r ? sizes : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      className={cn('h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain', imgClassName)}
      style={{ objectPosition: position }}
    />
  )
  return (
    <div
      className={cn('overflow-hidden', fill ? 'absolute inset-0' : 'relative', className)}
      style={!fill && ratio ? { aspectRatio: ratio } : undefined}
      data-placeholder={placeholder || undefined}
    >
      {r ? (
        <picture>
          {r.avif && <source type="image/avif" srcSet={r.avif} sizes={sizes} />}
          {r.webp && <source type="image/webp" srcSet={r.webp} sizes={sizes} />}
          {img}
        </picture>
      ) : (
        img
      )}
    </div>
  )
}
