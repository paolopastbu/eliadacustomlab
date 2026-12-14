import { cn } from '../../lib/cn'
import { MaskingTape } from '../decorations/MaskingTape'
import { Photo } from './Photo'

interface Props {
  src: string
  alt: string
  placeholder?: boolean
  /** "4 / 5", "1 / 1"... ignorato con `fillHeight` */
  ratio?: string
  /** riempie l'altezza del genitore (usato nelle celle della griglia galleria) */
  fillHeight?: boolean
  frame?: 'print' | 'polaroid' | 'bare'
  tape?: 'top' | 'corner' | 'none'
  tapeTone?: 'cream' | 'lime' | 'pink' | 'kraft'
  /** gradi */
  rotate?: number
  caption?: string
  sizes?: string
  priority?: boolean
  seed?: number
  className?: string
  figureClassName?: string
}

/**
 * Fotografia con cornice bianca da stampa o da polaroid, nastro adesivo
 * e piccola rotazione. Gli effetti sono scelti dal contenuto: non sono uguali per tutte.
 */
export function PolaroidPhoto({
  src,
  alt,
  placeholder,
  ratio = '4 / 5',
  fillHeight = false,
  frame = 'print',
  tape = 'none',
  tapeTone = 'cream',
  rotate = 0,
  caption,
  sizes,
  priority,
  seed = 1,
  className,
  figureClassName,
}: Props) {
  const bare = frame === 'bare'
  return (
    <figure
      className={cn('polaroid-fig relative m-0', fillHeight && 'flex h-full flex-col', figureClassName)}
      style={{ '--rot': `${rotate}deg` } as React.CSSProperties}
    >
      <div
        className={cn(
          !bare && 'print-frame',
          frame === 'polaroid' && 'print-frame--polaroid',
          fillHeight && 'flex min-h-0 flex-1 flex-col',
          'relative',
          className,
        )}
      >
        <div className={cn('relative', fillHeight && 'min-h-0 flex-1')}>
          <Photo
            src={src}
            alt={alt}
            ratio={fillHeight ? undefined : ratio}
            fill={fillHeight}
            placeholder={placeholder}
            sizes={sizes}
            priority={priority}
          />
        </div>
        {frame === 'polaroid' && caption && (
          <figcaption
            className="type-note absolute inset-x-2 flex items-center justify-center text-center text-[1.15rem] leading-none md:text-[1.35rem]"
            style={{ bottom: 'clamp(4px, 0.7vw, 10px)', height: 'clamp(24px, 3.4vw, 42px)' }}
          >
            {caption}
          </figcaption>
        )}
      </div>

      {tape === 'top' && (
        <MaskingTape
          tone={tapeTone}
          seed={seed}
          rotate={seed % 2 ? -4 : 3}
          className="absolute left-1/2 top-0 z-10 w-[30%] min-w-[58px] max-w-[132px]"
          style={{ translate: '-50% -58%' }}
        />
      )}
      {tape === 'corner' && (
        <MaskingTape
          tone={tapeTone}
          seed={seed + 3}
          rotate={seed % 2 ? -38 : 36}
          className={cn(
            'absolute top-0 z-10 w-[28%] min-w-[54px] max-w-[116px]',
            seed % 2 ? 'left-0' : 'right-0',
          )}
          style={{ translate: seed % 2 ? '-34% -36%' : '34% -36%' }}
        />
      )}
    </figure>
  )
}
