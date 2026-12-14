import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { copy } from '../../data/copy'
import {
  gallery,
  galleryCategories,
  galleryConfig,
  type GalleryCategory,
  type GalleryEntry,
  type GalleryPhoto,
} from '../../data/gallery'
import { cn } from '../../lib/cn'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandArrow } from '../decorations/HandArrow'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { Scribble } from '../decorations/Scribble'
import { SectionDivider } from '../decorations/SectionDivider'
import { Note } from '../ui/Note'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'

/**
 * La lightbox (Radix Dialog + animazioni) serve solo al primo click: la carico
 * a parte e la scarico in background appena il browser è inattivo, così non
 * pesa sul primo caricamento e al click è già pronta.
 */
const loadLightbox = () => import('./PhotoLightbox')
const PhotoLightbox = lazy(() => loadLightbox().then((m) => ({ default: m.PhotoLightbox })))

const categoryLabel = (id: GalleryCategory) => galleryCategories.find((c) => c.id === id)?.label ?? ''

const SIZES: Record<GalleryPhoto['size'], string> = {
  feature: '(min-width: 768px) 46vw, 100vw',
  wide: '(min-width: 768px) 46vw, 100vw',
  square: '(min-width: 768px) 30vw, 50vw',
  tall: '(min-width: 768px) 30vw, 50vw',
  strip: '(min-width: 768px) 30vw, 100vw',
  small: '(min-width: 768px) 16vw, 50vw',
}

export function PhotoArchiveSection() {
  const c = copy.archive
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  // dove si trova la miniatura cliccata: da lì esce la foto ingrandita
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null)

  // precarica la lightbox quando il browser è libero (o al primo hover/focus sulle foto)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
    idle(() => void loadLightbox())
  }, [])

  const entries = useMemo<GalleryEntry[]>(
    () =>
      [...gallery]
        .sort((a, b) => a.order - b.order)
        .filter((e) => e.type === 'note' || filter === 'all' || e.category === filter),
    [filter],
  )
  const photos = useMemo(() => entries.filter((e): e is GalleryPhoto => e.type === 'photo'), [entries])

  return (
    <section id={c.id} aria-labelledby="archive-title" className="section has-greeter bg-pink">
      <PaperTexture grain="coarse" grainStrength={0.6} mottle={0.2} />

      {/* decorazioni di bordo */}
      <Pop className="absolute -right-[9vw] -top-[0.5%] z-[1] w-[22vw] max-w-[230px] md:-right-[3vw] md:top-[1.5%] md:w-[12vw]" delay={0.2} from={8}>
        <HandDrawnFlower variant="bloom" seed={34} tone="lime" className="w-full" />
      </Pop>
      <Pop className="absolute -left-[5vw] top-[24rem] z-[1] hidden w-[12vw] max-w-[190px] md:block" delay={0.4} from={6}>
        <Scribble kind="loops" tone="lime" tone2="white" w={220} h={70} seed={21} strokeWidth={10} className="w-full rotate-[18deg]" />
      </Pop>

      <div className="section-inner pb-[clamp(4.5rem,9vw,8rem)] pt-[clamp(3.4rem,8vw,6.5rem)]">
        <SectionDivider seed={51} className="mb-[clamp(2.2rem,5vw,4rem)]" />

        <header className="relative mb-[clamp(2.6rem,6vw,5rem)] flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 id="archive-title" className="type-hand -rotate-1 text-[clamp(3.2rem,11vw,7.6rem)]">
              {c.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14} className="relative md:pb-3 md:pr-[4vw]">
            <p className="type-note relative inline-block rotate-[2deg] text-[1.7rem] md:text-[2.15rem]">
              {c.subtitle}
              <HandArrow
                w={86}
                h={64}
                seed={31}
                curve={0.36}
                delay={0.9}
                className="absolute -bottom-12 left-[8%] hidden w-16 md:block"
                style={{ rotate: '24deg' }}
              />
            </p>
          </Reveal>
        </header>

        {galleryConfig.showFilters && (
          <div role="group" aria-label="Filtra le foto per categoria" className="mb-10 flex flex-wrap gap-3">
            {[{ id: 'all' as const, label: 'Tutte' }, ...galleryCategories].map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={filter === cat.id}
                onClick={() => setFilter(cat.id)}
                className={cn(
                  'rounded-full border-2 border-ink px-4 py-1.5 font-display text-[0.85rem] uppercase tracking-[0.05em] transition-transform hover:-rotate-2',
                  filter === cat.id ? 'bg-ink text-paper' : 'bg-paper',
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        <div className="archive-wrap relative">
          <ul className="archive-grid" aria-label="Fotografie delle creazioni">
            {entries.map((e, i) => {
              if (e.type === 'note') {
                return (
                  <li key={e.id} className="archive-item archive-item--note flex items-center justify-center">
                    <Reveal delay={0.1} className="relative px-2 text-center">
                      <HandStar kind="spark" size={36} seed={9} delay={0.6} className="mx-auto mb-2 h-8 w-8" />
                      <Note
                        rotate={e.rotate ?? 3}
                        className="!whitespace-normal !text-[1.4rem] leading-[1.05] md:!text-[clamp(1.3rem,1.9vw,1.95rem)]"
                      >
                        {e.text}
                      </Note>
                    </Reveal>
                  </li>
                )
              }
              const pIndex = photos.findIndex((p) => p.id === e.id)
              const caption = e.title ?? e.note ?? categoryLabel(e.category)
              return (
                <li key={e.id} className={cn('archive-item', `archive-item--${e.size}`)}>
                  <Reveal className="h-full" delay={(i % 3) * 0.08} y={26} rotate={e.rotate ? e.rotate * 0.6 : 0} amount={0.1}>
                    <button
                      type="button"
                      className="archive-btn"
                      data-gallery-id={e.id}
                      aria-haspopup="dialog"
                      aria-label={`Ingrandisci: ${e.title ?? e.alt}`}
                      onClick={(ev) => {
                        const r = ev.currentTarget.getBoundingClientRect()
                        setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
                        setOpenIndex(pIndex)
                      }}
                    >
                      <PolaroidPhoto
                        src={e.src}
                        alt=""
                        placeholder={e.placeholder}
                        fillHeight
                        frame={e.frame ?? 'print'}
                        tape={e.tape ?? 'none'}
                        tapeTone={i % 3 === 0 ? 'cream' : i % 3 === 1 ? 'lime' : 'kraft'}
                        rotate={e.rotate ?? 0}
                        caption={e.frame === 'polaroid' ? caption : undefined}
                        seed={i + 1}
                        sizes={SIZES[e.size]}
                      />
                      {e.frame !== 'polaroid' && <span className="archive-caption">{caption}</span>}
                    </button>
                    {e.note && e.frame !== 'polaroid' && (
                      <span className="pointer-events-none absolute left-[6%] top-full z-[5] mt-[3px] hidden lg:block">
                        <Note rotate={-3} className="!text-[1.35rem] !leading-none">
                          {e.note}
                        </Note>
                      </span>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ul>

          {/* spazio vuoto intenzionale in fondo, riempito da una pennellata e una stella */}
          <Pop className="pointer-events-none absolute -bottom-6 right-[2%] hidden w-[22%] max-w-[240px] md:block" delay={0.3} from={4}>
            <BrushStroke tone="yellow" w={300} h={50} seed={44} className="w-full -rotate-[4deg]" />
          </Pop>
          <Pop className="pointer-events-none absolute -bottom-10 right-[26%] hidden w-12 md:block" delay={0.7}>
            <HandStar kind="five" size={48} seed={22} fillTone="white" delay={0.9} />
          </Pop>
        </div>
      </div>

      <Suspense fallback={null}>
        <PhotoLightbox photos={photos} index={openIndex} onIndexChange={setOpenIndex} origin={origin} />
      </Suspense>
      <ArtistGreeter slot="archive" />
    </section>
  )
}
