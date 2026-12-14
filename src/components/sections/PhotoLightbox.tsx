import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, type PanInfo, type Variants } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { galleryCategories, type GalleryPhoto } from '../../data/gallery'
import { projects } from '../../data/projects'
import { asset, responsiveSources } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { useMotionOk } from '../../hooks/useMotionOk'
import { HandStar } from '../decorations/HandStar'
import { MaskingTape } from '../decorations/MaskingTape'
import { PaperTexture } from '../decorations/PaperTexture'
import { Scribble } from '../decorations/Scribble'
import { Pop } from '../ui/Pop'

export interface LightboxOrigin {
  /** centro della miniatura cliccata, in pixel dello schermo */
  x: number
  y: number
}

interface Props {
  photos: GalleryPhoto[]
  /** indice della foto aperta, null = chiusa */
  index: number | null
  onIndexChange: (i: number | null) => void
  /** da dove "esce" la foto quando si apre (la miniatura cliccata) */
  origin?: LightboxOrigin | null
}

const label = (id: string) => galleryCategories.find((c) => c.id === id)?.label ?? ''
const projectName = (id?: string) => projects.find((p) => p.id === id)?.name

/**
 * Fondo e nastro cambiano a ogni foto, come i colori delle sezioni del sito.
 * Il rosa chiaro dell'archivio è escluso: aprendosi sopra la sezione non si vedrebbe.
 * (Le classi sono scritte per esteso perché Tailwind le trovi nel sorgente.)
 */
const BACKDROPS = [
  { bg: 'bg-yellow', tape: 'pink' },
  { bg: 'bg-lime', tape: 'cream' },
  { bg: 'bg-pink-deep', tape: 'lime' },
] as const

/** Inclinazione "da tavolo" della foto: piccola, fissa per ogni foto (niente casualità a ogni render). */
function restRotation(id: string): number {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const steps = [-2.2, 1.6, -1.1, 2.1, -0.7, 1.2, -1.7, 0.8]
  return steps[h % steps.length]
}

type Point = { x: number; y: number }
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/** Centro (dentro lo schermo) della miniatura di una foto: serve alla chiusura, che "rientra" lì. */
function thumbPoint(id: string): Point | null {
  const el = document.querySelector<HTMLElement>(`[data-gallery-id="${CSS.escape(id)}"]`)
  if (!el) return null
  const r = el.getBoundingClientRect()
  return { x: clamp(r.left + r.width / 2, 0, innerWidth), y: clamp(r.top + r.height / 2, 0, innerHeight) }
}

const circle = (radius: number, p: Point) => `circle(${Math.round(radius)}px at ${Math.round(p.x)}px ${Math.round(p.y)}px)`
const reach = (p: Point) => Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y)) + 24

interface CardCustom {
  ok: boolean
  dir: 1 | -1
  /** prima apertura: la foto esce dalla miniatura invece di scorrere di lato */
  fly: boolean
  /** scostamento dal centro dello schermo alla miniatura */
  ox: number
  oy: number
  rest: number
}

const EASE = [0.22, 0.8, 0.28, 1] as const

const cardVariants: Variants = {
  enter: (c: CardCustom) => {
    if (!c.ok) return { opacity: 0 }
    return c.fly
      ? { opacity: 0, x: c.ox, y: c.oy, scale: 0.22, rotate: c.rest - 18 }
      : { opacity: 0, x: c.dir * 150, y: 14, scale: 0.92, rotate: c.rest + c.dir * 10 }
  },
  center: (c: CardCustom) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: c.ok ? c.rest : 0,
    transition: !c.ok
      ? { duration: 0.01 }
      : c.fly
        ? { type: 'spring', stiffness: 150, damping: 15, mass: 0.9, delay: 0.1, opacity: { duration: 0.2, delay: 0.1 } }
        : { type: 'spring', stiffness: 280, damping: 25, opacity: { duration: 0.2 } },
  }),
  exit: (c: CardCustom) =>
    c.ok
      ? { opacity: 0, x: -c.dir * 150, y: 14, scale: 0.92, rotate: c.rest - c.dir * 10, transition: { duration: 0.26, ease: 'easeIn' } }
      : { opacity: 0, transition: { duration: 0.01 } },
}

/** Foto a misura: la cornice si stringe attorno all'immagine, qualunque sia il suo formato. */
function LightboxImage({ src, alt }: { src: string; alt: string }) {
  const r = responsiveSources(src)
  const sizes = '(min-width: 64rem) 75vw, 94vw'
  return (
    <picture>
      {r?.avif && <source type="image/avif" srcSet={r.avif} sizes={sizes} />}
      {r?.webp && <source type="image/webp" srcSet={r.webp} sizes={sizes} />}
      <img
        src={r?.fallback ?? asset(src)}
        alt={alt}
        width={r?.width}
        height={r?.height}
        sizes={r ? sizes : undefined}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className="lb-img"
      />
    </picture>
  )
}

const arrowProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 22 22',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

/**
 * Lightbox accessibile: Radix Dialog per focus-trap, ESC, aria e blocco scroll;
 * frecce da tastiera, swipe su touch, pulsanti prev/next, clic fuori per chiudere,
 * ritorno del focus alla miniatura.
 *
 * Aspetto da "tavolo di lavoro": fondo colorato con carta granulosa, la foto è una
 * stampa con nastro adesivo che esce dalla miniatura e si posa un po' storta.
 * Con "riduci movimento" restano solo le dissolvenze.
 */
export function PhotoLightbox({ photos, index, onIndexChange, origin }: Props) {
  const ok = useMotionOk()
  const open = index !== null
  const [dir, setDir] = useState<1 | -1>(1)
  // Mantiene l'ultima foto durante l'animazione di chiusura
  const lastIndex = useRef(0)
  if (index !== null) lastIndex.current = index
  const shown = index ?? lastIndex.current
  const current = photos[shown]
  const n = photos.length

  // La foto "esce dalla miniatura" solo alla prima apertura; poi scorre di lato
  const flown = useRef(false)
  useEffect(() => {
    if (!open) flown.current = false
  }, [open])

  const go = useCallback(
    (delta: 1 | -1) => {
      if (index === null || n < 2) return
      flown.current = true
      setDir(delta)
      onIndexChange((index + delta + n) % n)
    },
    [index, n, onIndexChange],
  )

  // Precarica le foto vicine per un cambio istantaneo
  useEffect(() => {
    if (index === null) return
    ;[(index + 1) % n, (index - 1 + n) % n].forEach((i) => {
      const img = new Image()
      img.src = asset(photos[i].src)
    })
  }, [index, n, photos])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  const onDragEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -520) go(1)
    else if (info.offset.x > 70 || info.velocity.x > 520) go(-1)
  }

  // Un clic sullo sfondo vuoto (non sulla foto o sui pulsanti) chiude
  const closeOnBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onIndexChange(null)
  }

  if (!current) return null

  const backdrop = BACKDROPS[shown % BACKDROPS.length]
  const rest = restRotation(current.id)
  const meta = [label(current.category), projectName(current.project)].filter(Boolean).join('  ·  ')
  const hasCaption = Boolean(current.title || current.description || meta)
  // altezza (in rem) che la didascalia sottrae alla foto: stima in base a cosa c'è da scrivere
  const capRem = hasCaption ? 1.6 + (current.title ? 3.4 : 0) + (current.description ? 5.4 : 0) + (meta ? 2 : 0) : 0

  const from: Point = origin ?? { x: innerWidth / 2, y: innerHeight / 2 }
  const to: Point = (open && thumbPoint(current.id)) || from
  const custom: CardCustom = {
    ok,
    dir,
    fly: ok && !flown.current && origin != null,
    ox: from.x - innerWidth / 2,
    oy: from.y - innerHeight / 2,
    rest,
  }

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onIndexChange(null)}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className={cn('fixed inset-0 z-[90] transition-colors duration-300', backdrop.bg)}
                initial={ok ? { clipPath: circle(0, from) } : { opacity: 0 }}
                animate={ok ? { clipPath: circle(reach(from), from) } : { opacity: 1 }}
                exit={ok ? { clipPath: circle(0, to) } : { opacity: 0 }}
                transition={{ duration: ok ? 0.55 : 0.01, ease: EASE }}
              >
                <PaperTexture grain="coarse" grainStrength={0.6} mottle={0.14} />
              </motion.div>
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onKeyDown={onKeyDown}
              onCloseAutoFocus={(e) => {
                // il focus torna alla miniatura della foto che stavi guardando
                e.preventDefault()
                const el = document.querySelector<HTMLElement>(`[data-gallery-id="${current.id}"]`)
                el?.focus({ preventScroll: false })
              }}
            >
              <motion.div
                className="fixed inset-0 z-[91] flex flex-col text-ink outline-none"
                onClick={closeOnBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: ok ? 0.25 : 0.01, delay: ok ? 0.16 : 0 } }}
                exit={{ opacity: 0, transition: { duration: ok ? 0.2 : 0.01 } }}
              >
                <Dialog.Title className="sr-only">
                  Foto {shown + 1} di {n}
                </Dialog.Title>
                <Dialog.Description className="sr-only">
                  {current.title ?? current.alt}. Usa le frecce sinistra e destra per scorrere le foto, Esc per chiudere.
                </Dialog.Description>
                <p className="sr-only" aria-live="polite">
                  Foto {shown + 1} di {n}: {current.title ?? current.alt}
                </p>

                <div className="pointer-events-none relative z-20 flex items-start justify-between px-4 pt-4 sm:px-8 sm:pt-6">
                  <p className="lb-count pointer-events-auto" aria-hidden="true">
                    {shown + 1} <span className="opacity-55">/ {n}</span>
                  </p>
                  <Dialog.Close className="lb-icon-btn lb-icon-btn--ink pointer-events-auto" aria-label="Chiudi la foto">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M3.5 4.2 16.4 16" />
                      <path d="M16.2 3.6 4 16.5" />
                    </svg>
                  </Dialog.Close>
                </div>

                <div
                  className="lb-stage relative flex min-h-0 w-full flex-1 items-center justify-center px-3 pb-[4.6rem] pt-6 sm:px-24 sm:pb-8 sm:pt-8"
                  onClick={closeOnBackdrop}
                >
                  {/* decorazioni di bordo, dietro la foto: solo su schermi larghi, una sola comparsa */}
                  <Pop className="pointer-events-none absolute bottom-[7%] left-[3.5%] hidden w-12 lg:block" delay={0.55}>
                    <HandStar kind="five" size={48} seed={12} fillTone="white" delay={0.7} />
                  </Pop>
                  <Pop className="pointer-events-none absolute right-[3.5%] top-[8%] hidden w-24 lg:block" delay={0.7} from={10}>
                    <Scribble kind="loops" tone="white" tone2="ink" w={220} h={70} seed={7} strokeWidth={8} className="w-full rotate-[-12deg]" />
                  </Pop>
                  {n > 1 && (
                    <button
                      type="button"
                      className="lb-icon-btn absolute bottom-3 left-4 z-10 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2"
                      onClick={() => go(-1)}
                      aria-label="Foto precedente"
                    >
                      <svg {...arrowProps}>
                        <path d="M18 11.3C13 10.6 8 11 4.2 11.1M9.4 5.4 4 11.2l5.8 5.6" />
                      </svg>
                    </button>
                  )}

                  <AnimatePresence custom={custom} mode="popLayout">
                    <motion.figure
                      key={current.id}
                      custom={custom}
                      variants={cardVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className={cn('lb-card', !hasCaption && 'lb-card--bare')}
                      style={{ '--lb-cap': `${capRem}rem` } as React.CSSProperties}
                      drag={n > 1 ? 'x' : false}
                      dragSnapToOrigin
                      dragElastic={0.22}
                      dragMomentum={false}
                      onDragEnd={onDragEnd}
                    >
                      <MaskingTape
                        tone={backdrop.tape}
                        seed={shown + 2}
                        rotate={shown % 2 ? 4 : -3}
                        className="absolute left-1/2 top-0 z-10 w-[26%] min-w-[64px] max-w-[140px]"
                        style={{ translate: '-50% -58%' }}
                      />
                      <LightboxImage src={current.src} alt={current.alt} />
                      {hasCaption && (
                        <figcaption className="lb-cap">
                          {current.title && <p className="type-hand text-[1.7rem] leading-none sm:text-[2.2rem]">{current.title}</p>}
                          {current.description && <p className="mx-auto mt-1.5 max-w-xl text-[0.95rem] leading-snug">{current.description}</p>}
                          {meta && <p className="mt-1.5 font-display text-[0.74rem] uppercase tracking-[0.12em] opacity-70">{meta}</p>}
                        </figcaption>
                      )}
                    </motion.figure>
                  </AnimatePresence>

                  {n > 1 && (
                    <button
                      type="button"
                      className="lb-icon-btn absolute bottom-3 right-4 z-10 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2"
                      onClick={() => go(1)}
                      aria-label="Foto successiva"
                    >
                      <svg {...arrowProps}>
                        <path d="M4 10.8c5 .7 10 .3 13.8.2M12.6 5.4 18 10.8l-5.8 5.6" />
                      </svg>
                    </button>
                  )}

                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
