import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { galleryCategories, type GalleryPhoto } from '../../data/gallery'
import { projects } from '../../data/projects'
import { asset } from '../../lib/assets'
import { useMotionOk } from '../../hooks/useMotionOk'
import { Photo } from '../ui/Photo'

interface Props {
  photos: GalleryPhoto[]
  /** indice della foto aperta, null = chiusa */
  index: number | null
  onIndexChange: (i: number | null) => void
}

const label = (id: string) => galleryCategories.find((c) => c.id === id)?.label ?? ''
const projectName = (id?: string) => projects.find((p) => p.id === id)?.name

/**
 * Lightbox accessibile: Radix Dialog per focus-trap, ESC, aria e blocco scroll;
 * frecce da tastiera, swipe su touch, pulsanti prev/next, ritorno del focus
 * alla miniatura. Aspetto volutamente semplice: la foto è la protagonista.
 */
export function PhotoLightbox({ photos, index, onIndexChange }: Props) {
  const ok = useMotionOk()
  const open = index !== null
  const [dir, setDir] = useState<1 | -1>(1)
  // Mantiene l'ultima foto durante l'animazione di chiusura
  const lastIndex = useRef(0)
  if (index !== null) lastIndex.current = index
  const current = photos[index ?? lastIndex.current]
  const n = photos.length

  const go = useCallback(
    (delta: 1 | -1) => {
      if (index === null || n < 2) return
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

  if (!current) return null
  const meta = [label(current.category), projectName(current.project)].filter(Boolean).join('  ·  ')
  const slide = ok ? 48 : 0

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onIndexChange(null)}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[90] bg-ink/92"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: ok ? 0.25 : 0.01 }}
              />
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
                className="fixed inset-0 z-[91] flex flex-col text-paper outline-none"
                initial={{ opacity: 0, scale: ok ? 0.97 : 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: ok ? 0.98 : 1 }}
                transition={{ duration: ok ? 0.3 : 0.01, ease: [0.22, 0.8, 0.28, 1] }}
              >
                <Dialog.Title className="sr-only">
                  Foto {(index ?? lastIndex.current) + 1} di {n}
                </Dialog.Title>
                <Dialog.Description className="sr-only">
                  {current.title ?? current.alt}. Usa le frecce sinistra e destra per scorrere le foto, Esc per chiudere.
                </Dialog.Description>

                <div className="flex items-center justify-between px-4 pb-2 pt-4 sm:px-8 sm:pt-6">
                  <p className="font-display text-sm tracking-wide" aria-hidden="true">
                    {(index ?? lastIndex.current) + 1} <span className="opacity-50">/ {n}</span>
                  </p>
                  <Dialog.Close className="lb-icon-btn" aria-label="Chiudi la foto">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M3.5 4.2 16.4 16" />
                      <path d="M16.2 3.6 4 16.5" />
                    </svg>
                  </Dialog.Close>
                </div>

                <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
                  {n > 1 && (
                    <button type="button" className="lb-icon-btn absolute left-2 top-1/2 z-10 -translate-y-1/2 sm:left-6" onClick={() => go(-1)} aria-label="Foto precedente">
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 11.3C13 10.6 8 11 4.2 11.1M9.4 5.4 4 11.2l5.8 5.6" />
                      </svg>
                    </button>
                  )}

                  <AnimatePresence initial={false} custom={dir} mode="popLayout">
                    <motion.div
                      key={current.id}
                      custom={dir}
                      className="absolute inset-x-2 inset-y-0 sm:inset-x-20"
                      initial={{ opacity: 0, x: dir * slide }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -dir * slide }}
                      transition={{ duration: ok ? 0.32 : 0.01, ease: [0.22, 0.8, 0.28, 1] }}
                      drag={n > 1 ? 'x' : false}
                      dragSnapToOrigin
                      dragElastic={0.22}
                      dragMomentum={false}
                      onDragEnd={onDragEnd}
                    >
                      <Photo src={current.src} alt={current.alt} fill fit="contain" sizes="100vw" priority />
                    </motion.div>
                  </AnimatePresence>

                  {n > 1 && (
                    <button type="button" className="lb-icon-btn absolute right-2 top-1/2 z-10 -translate-y-1/2 sm:right-6" onClick={() => go(1)} aria-label="Foto successiva">
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 10.8c5 .7 10 .3 13.8.2M12.6 5.4 18 10.8l-5.8 5.6" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="px-6 pb-6 pt-3 text-center sm:pb-8" aria-live="polite">
                  {current.title && <p className="type-hand text-[1.9rem] sm:text-[2.3rem]">{current.title}</p>}
                  {current.description && <p className="mx-auto mt-1 max-w-xl text-[0.98rem] opacity-90">{current.description}</p>}
                  {meta && <p className="mt-1.5 font-display text-[0.78rem] uppercase tracking-[0.12em] opacity-65">{meta}</p>}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
