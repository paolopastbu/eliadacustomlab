import type { ReactNode } from 'react'
import { copy } from '../../data/copy'
import type { Project } from '../../data/projects'
import { cn } from '../../lib/cn'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandArrow } from '../decorations/HandArrow'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { MaskingTape } from '../decorations/MaskingTape'
import { PaintBlot } from '../decorations/PaintBlot'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import type { GreeterSlot } from '../../data/greeters'
import { Scribble } from '../decorations/Scribble'
import { EditorialFrame } from '../ui/EditorialFrame'
import { Note } from '../ui/Note'
import { Photo } from '../ui/Photo'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { projectSplats } from '../../data/splats'

const BG = { pink: 'bg-pink', lime: 'bg-lime', yellow: 'bg-yellow' } as const

/**
 * Ogni creazione ha la sua composizione: stessa grammatica (linee, nodo, foto
 * principale + foto di dettaglio ruotata) ma decorazioni, rapporti e posizioni
 * pensati sul singolo caso, non un componente "card" ripetuto.
 */
export function FeaturedProjectSection({ project: p, index }: { project: Project; index: number }) {
  const c = copy.works
  const left = p.side === 'left'
  const titleId = `${p.id}-title`
  const ratios = ['10 / 11', '1 / 1', '9 / 10']
  const noteBottom = index === 1
  const nodeTop = index !== 1
  // il nastro va sul lato opposto al nodo bianco, per non sovrapporsi
  const tapeRight = (!left && nodeTop) || (left && !nodeTop)

  const decor: ReactNode = (
    <>
      {/* annotazione sulla foto principale: fuori dal soggetto, nel margine */}
      {p.main.note && (
        <div
          className={cn(
            'absolute z-[6] flex items-end gap-1',
            noteBottom ? 'bottom-[-3.7rem] left-[8%] lg:bottom-[-4.6rem] lg:left-auto lg:right-[6%]' : 'right-[6%] top-[-3.5rem] lg:top-[-4.7rem]',
          )}
        >
          <Note rotate={noteBottom ? 3 : -3}>{p.main.note}</Note>
          <HandArrow
            w={64}
            h={48}
            seed={index + 20}
            curve={0.3}
            flipY={noteBottom}
            delay={0.9}
            className="hidden w-12 lg:block"
            style={{ marginBottom: noteBottom ? '1.6rem' : '-1.6rem' }}
          />
        </div>
      )}

      {index === 0 && (
        <>
          <Pop className="absolute left-[44%] top-[26%] z-[5] hidden w-[11%] lg:block" delay={0.3} from={4}>
            <Scribble kind="zigzag" tone="yellow" tone2="lime" w={200} h={96} seed={8} strokeWidth={12} className="w-full rotate-[8deg]" />
          </Pop>
          <Pop className="absolute left-[7%] top-[-3.4rem] z-[5] hidden w-14 lg:block" delay={0.6}>
            <HandStar kind="five" size={52} seed={14} fillTone="lime" delay={0.9} />
          </Pop>
        </>
      )}
      {index === 1 && (
        <>
          <Pop className="absolute left-[41%] top-[16%] z-[5] hidden w-[10.5%] lg:block" delay={0.3}>
            <HandDrawnFlower variant="bloom" seed={15} tone="pink" className="w-full" />
          </Pop>

        </>
      )}
      {index === 2 && (
        <>
          <Pop className="absolute left-[41%] top-[24%] z-[5] hidden w-[12%] lg:block" delay={0.3} from={5}>
            <BrushStroke tone="pink" w={280} h={50} seed={19} className="w-full -rotate-[12deg]" />
          </Pop>
          <Pop className="absolute -right-3 bottom-[10%] z-[5] hidden w-20 lg:block" delay={0.6}>
            <PaintBlot tone="lime" r={32} seed={3} splatter={5} className="w-full" />
          </Pop>
        </>
      )}
    </>
  )

  const media = (
    <>
      <Photo
        src={p.main.src}
        alt={p.main.alt}
        placeholder={p.main.placeholder}
        position={p.main.position}
        fill
        sizes="(min-width: 1024px) 46vw, 100vw"
      />
      {/* nastro sull'angolo della foto */}
      <Pop
        className={cn('absolute z-10 w-[22%] max-w-[150px]', tapeRight ? '-right-[2%] -top-[4.5%]' : '-left-[2%] -top-[4.5%]')}
        delay={0.25}
        from={-3}
      >
        <MaskingTape
          tone={index === 1 ? 'pink' : index === 2 ? 'lime' : 'cream'}
          w={150}
          h={54}
          seed={index + 5}
          rotate={tapeRight ? 6 : -6}
        />
      </Pop>

      {/* foto di dettaglio (facoltativa): più piccola, ruotata, sovrapposta al bordo */}
      {p.detail && (
        <Reveal
          className={cn(
            'absolute z-10 w-[42%] max-w-[270px]',
            left ? 'bottom-[-2.4rem] right-[4%] lg:bottom-[5%] lg:right-[3%] xl:right-[-14%]' : 'bottom-[-2.4rem] left-[4%] lg:bottom-[5%] lg:left-[3%] xl:left-[-14%]',
          )}
          delay={0.2}
          rotate={left ? -5 : 5}
        >
          <PolaroidPhoto
            src={p.detail.src}
            alt={p.detail.alt}
            placeholder={p.detail.placeholder}
            ratio="1 / 1"
            frame="polaroid"
            tape={index === 2 ? 'corner' : 'top'}
            tapeTone={index === 0 ? 'lime' : 'cream'}
            rotate={left ? 4 : -4}
            caption={p.detail.note}
            seed={index + 2}
            sizes="(min-width: 1024px) 18vw, 40vw"
          />
        </Reveal>
      )}

      {p.wip?.map((w, i) => (
        <Reveal
          key={w.src}
          className={cn('absolute z-10 w-[26%] max-w-[170px]', left ? 'bottom-[-1.6rem] left-[4%] lg:bottom-[-5%] lg:left-[5%]' : 'bottom-[-1.6rem] right-[4%] lg:bottom-[-5%] lg:right-[5%]')}
          delay={0.35 + i * 0.1}
          rotate={-6}
        >
          <PolaroidPhoto
            src={w.src}
            alt={w.alt}
            placeholder={w.placeholder}
            ratio="4 / 5"
            frame="polaroid"
            tape="corner"
            tapeTone="pink"
            rotate={left ? -5 : 5}
            caption={w.note}
            seed={index + 8}
            sizes="14vw"
          />
        </Reveal>
      ))}
    </>
  )

  return (
    <article id={p.id} aria-labelledby={titleId} className={cn('section has-greeter', BG[p.tone])}>
      {p.grain ? <PaperTexture grain="coarse" grainStrength={0.55} mottle={0.16} /> : <PaperTexture grain={null} mottle={0.05} />}
      <PaintSplats items={projectSplats(index, p.tone)} />
      <div className="section-inner pb-[clamp(5.5rem,10vw,9rem)] pt-[clamp(5.2rem,9vw,9rem)]">
        <EditorialFrame
          mediaSide={p.side}
          split={52}
          node={index === 1 ? 'bottom' : 'top'}
          mediaRatio={ratios[index % ratios.length]}
          seed={index * 7 + 41}
          className="frame--overlap"
          head={
            <Reveal>
              <p className="type-note mb-1 text-[1.4rem] md:text-[1.6rem]">Custom n°{p.number}</p>
              <h3 id={titleId} className="type-hand -rotate-1 text-[clamp(2.7rem,8.2vw,4.7rem)]">
                {p.name}
              </h3>
            </Reveal>
          }
          body={
            <div className="max-w-[27rem] space-y-7">
              <Reveal>
                <h4 className="type-label">{c.ideaLabel}</h4>
                <p className="type-body mt-1.5">{p.idea}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h4 className="type-label">{c.handworkLabel}</h4>
                <p className="type-body mt-1.5">{p.handwork}</p>
              </Reveal>
            </div>
          }
          media={media}
          decor={decor}
        />
      </div>
      <ArtistGreeter slot={`project-${index + 1}` as GreeterSlot} />
    </article>
  )
}
