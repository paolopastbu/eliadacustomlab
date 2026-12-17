import { copy } from '../../data/copy'
import { scenes, type Scene } from '../../data/process'
import { cn } from '../../lib/cn'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandArrow } from '../decorations/HandArrow'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { SpiralBinding } from '../decorations/SpiralBinding'
import { Note } from '../ui/Note'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { splats } from '../../data/splats'

const RATIO: Record<Scene['shape'], string> = { portrait: '4 / 5', landscape: '5 / 4', square: '1 / 1' }

/**
 * Composizione "pagina di sketchbook": le foto sono incollate a mano su una
 * pagina a quadretti, ognuna con il suo appunto, in sequenza dal primo schizzo
 * al tocco finale. Su mobile la sequenza scende a zig-zag, come sfogliando.
 */
const PLACE = [
  // desktop (12 colonne): colonne, offset verticale, posizione appunto
  { col: 'lg:col-span-3 lg:col-start-1 lg:row-start-1', mt: 'lg:mt-4', mobile: 'w-[66%] mr-auto', noteSide: 'left' },
  { col: 'lg:col-span-5 lg:col-start-4 lg:row-start-1', mt: 'lg:mt-24', mobile: 'w-[84%] ml-auto', noteSide: 'right' },
  { col: 'lg:col-span-3 lg:col-start-10 lg:row-start-1', mt: 'lg:mt-2', mobile: 'w-[70%] mr-auto', noteSide: 'left' },
  { col: 'lg:col-span-3 lg:col-start-2 lg:row-start-2', mt: 'lg:mt-10', mobile: 'w-[62%] ml-auto', noteSide: 'right' },
  { col: 'lg:col-span-5 lg:col-start-6 lg:row-start-2', mt: 'lg:mt-0', mobile: 'w-[88%] mr-auto', noteSide: 'left' },
] as const

export function BehindTheScenesSection() {
  const c = copy.scenes
  return (
    <section id={c.id} aria-labelledby="scenes-title" className="section has-greeter bg-paper">
      <PaperTexture grain="fine" grainStrength={0.1} fibers={0.05} notebook />
      <PaintSplats items={splats.scenes} />
      <SpiralBinding className="absolute inset-x-0 top-0 z-[2] -translate-y-[10px]" />

      <div className="section-inner pb-[clamp(4.5rem,9vw,8rem)] pt-[clamp(4.4rem,9vw,8rem)]">
        {/* intestazione: titolo e testo come pagina di diario */}
        <header className="relative mb-[clamp(3rem,7vw,6rem)] grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[6%]">
          <Reveal className="relative">
            <h2 id="scenes-title" className="type-hand -rotate-1 text-[clamp(2.9rem,9.6vw,6.4rem)]">
              {c.title}
            </h2>
            <BrushStroke tone="lime" w={420} h={44} seed={52} className="absolute -bottom-1 left-0 -z-10 w-[min(74%,28rem)] rotate-[1deg]" />
          </Reveal>
          <div className="type-body relative max-w-[30rem] space-y-4 lg:pt-3">
            <Reveal as="p" className="type-note !text-[1.9rem] leading-[1.1] md:!text-[2.3rem]">
              {c.paragraphs[0]}
            </Reveal>
            {c.paragraphs.slice(1).map((p, i) => (
              <Reveal key={i} as="p" delay={0.08 * (i + 1)}>
                {p}
              </Reveal>
            ))}
          </div>
        </header>

        <ol className="relative grid list-none gap-y-14 p-0 lg:grid-cols-12 lg:gap-x-[2.2vw] lg:gap-y-[clamp(3rem,6vw,5.5rem)]">
          {scenes.map((s, i) => {
            const pl = PLACE[i % PLACE.length]
            return (
              <li key={s.id} className={cn('relative', pl.col, pl.mt)}>
                <div className={cn('relative lg:w-full', pl.mobile)}>
                  <Reveal rotate={s.rotate} delay={0.05} y={28}>
                    <PolaroidPhoto
                      src={s.src}
                      alt={s.alt}
                      placeholder={s.placeholder}
                      ratio={RATIO[s.shape]}
                      frame={s.frame}
                      tape={s.tape}
                      tapeTone={i % 2 ? 'pink' : 'cream'}
                      rotate={s.rotate}
                      caption={s.frame === 'polaroid' ? s.caption : undefined}
                      seed={i + 3}
                      sizes="(min-width: 1024px) 34vw, 80vw"
                    />
                  </Reveal>
                  {/* appunto e freccia verso la foto successiva */}
                  <div
                    className={cn(
                      'mt-3 flex items-start gap-2',
                      pl.noteSide === 'right' ? 'justify-end pr-2 text-right' : 'pl-1',
                    )}
                  >
                    <Note rotate={pl.noteSide === 'right' ? 2 : -3} className="!text-[1.6rem] md:!text-[1.95rem]">
                      {s.note}
                    </Note>
                    {i < scenes.length - 1 && (
                      <HandArrow
                        w={56}
                        h={46}
                        seed={i + 40}
                        curve={0.34}
                        delay={0.8}
                        flip={pl.noteSide === 'right'}
                        className="mt-1 w-10 lg:hidden"
                      />
                    )}
                  </div>
                </div>
              </li>
            )
          })}

          {/* frecce di collegamento tra le foto (solo desktop) */}
          <Pop className="pointer-events-none absolute left-[10.5%] top-[34%] hidden w-[6%] lg:block" delay={0.5}>
            <HandArrow w={90} h={46} seed={61} curve={0.3} delay={0.4} />
          </Pop>
          <Pop className="pointer-events-none absolute left-[67.5%] top-[40%] hidden w-[6%] lg:block" delay={0.6}>
            <HandArrow w={90} h={60} seed={62} curve={0.36} delay={0.4} flipY />
          </Pop>
          <Pop className="pointer-events-none absolute left-[78%] top-[46%] hidden w-[9%] lg:block" delay={0.5}>
            <HandArrow w={100} h={70} seed={63} curve={0.42} delay={0.4} flip />
          </Pop>
          <Pop className="pointer-events-none absolute left-[34%] top-[78%] hidden w-[6%] lg:block" delay={0.5}>
            <HandArrow w={90} h={50} seed={64} curve={0.3} delay={0.4} flipY />
          </Pop>

          {/* spazi vuoti riempiti da piccoli segni */}
          <Pop className="pointer-events-none absolute left-[5%] top-[58%] hidden w-[10%] max-w-[130px] lg:block" delay={0.5}>
            <HandDrawnFlower variant="tulip" seed={17} tone="pink" className="w-full" />
          </Pop>
          <Pop className="pointer-events-none absolute left-[60%] top-[74%] hidden w-12 lg:block" delay={0.8}>
            <HandStar kind="five" size={48} seed={7} fillTone="yellow" delay={1} />
          </Pop>
        </ol>
      </div>
      <ArtistGreeter slot="scenes" />
    </section>
  )
}
