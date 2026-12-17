import { lazy, Suspense, useEffect, useState } from 'react'
import { copy } from '../../data/copy'
import { galleryGroups, type GalleryPhoto } from '../../data/gallery'
import { imageAspect } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandArrow } from '../decorations/HandArrow'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { Scribble } from '../decorations/Scribble'
import { SectionDivider } from '../decorations/SectionDivider'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { archiveGapSplats, splats } from '../../data/splats'

/**
 * La lightbox (Radix Dialog + animazioni) serve solo al primo click: la carico
 * a parte e la scarico in background appena il browser è inattivo, così non
 * pesa sul primo caricamento e al click è già pronta.
 */
const loadLightbox = () => import('./PhotoLightbox')
const PhotoLightbox = lazy(() => loadLightbox().then((m) => ({ default: m.PhotoLightbox })))

/** larghezza della foto su schermi larghi, in base alla sua forma */
const DESKTOP_WIDTH: Record<GalleryPhoto['size'], string> = {
  feature: '46vw',
  wide: '46vw',
  square: '30vw',
  tall: '30vw',
  row: '40vw',
}
/** su telefono una foto per sottosezione occupa tutta la larghezza (di solito la prima), le altre mezza */
const sizesFor = (size: GalleryPhoto['size'], full: boolean) =>
  `(min-width: 768px) ${DESKTOP_WIDTH[size]}, ${full ? '100vw' : '50vw'}`

export function PhotoArchiveSection() {
  const c = copy.archive
  // sottosezione della foto aperta (resta impostata anche a lightbox chiusa, per l'animazione di uscita)
  const [groupIndex, setGroupIndex] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  // dove si trova la miniatura cliccata: da lì esce la foto ingrandita
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null)

  // precarica la lightbox quando il browser è libero (o al primo hover/focus sulle foto)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
    idle(() => void loadLightbox())
  }, [])

  return (
    <section id={c.id} aria-labelledby="archive-title" className="section has-greeter bg-pink">
      <PaperTexture grain="coarse" grainStrength={0.6} mottle={0.2} />
      <PaintSplats items={splats.archive} />

      {/* decorazioni di bordo */}
      <Pop className="absolute -right-[9vw] -top-[0.5%] z-[1] w-[22vw] max-w-[230px] md:-right-[3vw] md:top-[1.5%] md:w-[12vw]" delay={0.2} from={8}>
        <HandDrawnFlower variant="bloom" seed={34} tone="lime" className="w-full" />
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

        <div className="archive-wrap relative">
          {galleryGroups.map((g, gi) => {
            const titleId = `archive-${g.id}-title`
            const mirrored = gi % 2 === 1 // i titoli si alternano: a sinistra, a destra, a sinistra…
            return (
              <div key={g.id} id={`archive-${g.id}`} role="group" aria-labelledby={titleId} className="archive-group relative">
                <div className={cn('archive-group-head', mirrored && 'archive-group-head--right')}>
                  <Reveal delay={0.04} y={14}>
                    <span
                      aria-hidden="true"
                      className="inline-block rotate-[-4deg] rounded-full border-2 border-ink bg-paper px-3 pb-[0.1rem] pt-[0.22rem] font-display text-[0.95rem] tracking-[0.04em] shadow-[3px_3px_0_0_var(--color-ink)]"
                    >
                      {String(gi + 1).padStart(2, '0')}
                    </span>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <h3 id={titleId} className="type-hand relative inline-block -rotate-1 text-[clamp(2.6rem,7.4vw,5.2rem)] leading-[1.05]">
                      <BrushStroke
                        tone={g.tone}
                        w={420}
                        h={64}
                        seed={70 + gi * 7}
                        className="pointer-events-none absolute -bottom-[0.06em] left-[-4%] z-0 h-[0.46em] w-[108%]"
                        style={{ aspectRatio: 'auto' }}
                      />
                      <span className="relative z-[1]">{g.label}</span>
                    </h3>
                  </Reveal>
                </div>

                <ul
                  className="archive-grid"
                  data-layout={g.layout}
                  data-count={g.photos.length}
                  data-wide-last={g.layout === 'row' && g.photos.length === 3 && (imageAspect(g.photos[2].src) ?? 1) >= 1.1 ? '' : undefined}
                  aria-label={`Fotografie — ${g.label}`}
                >
                  {g.photos.map((e, i) => {
                    // il nome del soggetto sta sempre sotto la foto (se manca, la sottosezione)
                    const caption = e.title ?? g.label
                    // nel layout "row" ogni foto tiene le sue proporzioni (dal manifest; senza, quadrata)
                    const aspect = e.size === 'row' ? (imageAspect(e.src) ?? 1) : undefined
                    return (
                      <li
                        key={e.id}
                        className={cn('archive-item', `archive-item--${e.size}`)}
                        style={aspect ? ({ '--ar': aspect.toFixed(4) } as React.CSSProperties) : undefined}
                      >
                        <Reveal className="h-full" delay={i * 0.08} y={26} rotate={e.rotate ? e.rotate * 0.6 : 0} amount={0.1}>
                          <button
                            type="button"
                            className="archive-btn"
                            data-gallery-id={e.id}
                            aria-haspopup="dialog"
                            aria-label={`Ingrandisci: ${e.title ?? e.alt}`}
                            onClick={(ev) => {
                              const r = ev.currentTarget.getBoundingClientRect()
                              setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
                              setGroupIndex(gi)
                              setOpenIndex(i)
                            }}
                          >
                            <div className="archive-photo">
                              <PolaroidPhoto
                                src={e.src}
                                alt=""
                                placeholder={e.placeholder}
                                fillHeight
                                frame={e.frame ?? 'print'}
                                tape={e.tape ?? 'none'}
                                tapeTone={(gi + i) % 3 === 0 ? 'cream' : (gi + i) % 3 === 1 ? 'lime' : 'kraft'}
                                rotate={e.rotate ?? 0}
                                caption={e.frame === 'polaroid' ? caption : undefined}
                                seed={gi * 3 + i + 1}
                                sizes={sizesFor(e.size, e.size === 'row' ? i >= 2 : i === 0)}
                              />
                            </div>
                            {/* nella polaroid il nome sta già nella cornice, sotto l'immagine */}
                            {e.frame !== 'polaroid' && <span className="archive-label">{caption}</span>}
                          </button>
                        </Reveal>
                      </li>
                    )
                  })}
                </ul>

                {/* una macchia nello spazio tra questa sottosezione e la prossima */}
                {archiveGapSplats[gi] && <PaintSplats items={[archiveGapSplats[gi]]} />}
                {/* e uno scarabocchio a lato, nel primo spazio */}
                {gi === 0 && (
                  <Pop
                    className="pointer-events-none absolute right-[-3vw] top-[calc(100%_+_var(--group-gap)/2)] z-[1] hidden w-[12vw] max-w-[190px] -translate-y-1/2 md:block"
                    delay={0.4}
                    from={6}
                  >
                    <Scribble kind="loops" tone="lime" tone2="white" w={220} h={70} seed={21} strokeWidth={10} className="w-full rotate-[-12deg]" />
                  </Pop>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <Suspense fallback={null}>
        <PhotoLightbox
          photos={galleryGroups[groupIndex].photos}
          index={openIndex}
          onIndexChange={setOpenIndex}
          origin={origin}
        />
      </Suspense>
      <ArtistGreeter slot="archive" />
    </section>
  )
}
