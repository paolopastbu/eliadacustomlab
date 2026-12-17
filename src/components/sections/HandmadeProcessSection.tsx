import { useMemo } from 'react'
import { copy } from '../../data/copy'
import { processSteps } from '../../data/process'
import { inkLinePath } from '../../lib/handDrawn'
import { Doodle } from '../decorations/Doodle'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandUnderline } from '../decorations/HandUnderline'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { Scribble } from '../decorations/Scribble'
import { SectionDivider } from '../decorations/SectionDivider'
import { WhiteNode } from '../ui/WhiteNode'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { splats } from '../../data/splats'

/** Piccole irregolarità per ritmo visivo: ogni passaggio è appoggiato un po' diversamente. */
const OFFSETS = [0, 26, -6, 16, -12, 30]
const TILTS = [-5, 4, -3, 6, -4, 3]

/** Filo tratteggiato a mano che collega i passaggi su mobile. */
function DottedTrail() {
  const d = useMemo(() => inkLinePath(1000, 17, 1.6, true), [])
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 6 1000"
      preserveAspectRatio="none"
      className="absolute left-[calc(var(--circle)/2-3px)] top-8 h-[calc(100%-4rem)] w-[6px] md:hidden"
    >
      <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={3} strokeDasharray="0.1 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function HandmadeProcessSection() {
  const c = copy.process
  return (
    <section id={c.id} aria-labelledby="process-title" className="section has-greeter bg-yellow">
      <PaperTexture grain="fine" grainStrength={0.7} mottle={0.18} />
      <PaintSplats items={splats.process} />

      <div className="section-inner pb-[clamp(3.5rem,8vw,6.5rem)] pt-[clamp(3.4rem,8vw,6.5rem)]">
        <div className="relative">
          <SectionDivider seed={31} className="absolute inset-x-0 -top-[3px]" />
          <SectionDivider seed={32} delay={0.2} className="absolute inset-x-0 -bottom-[3px]" />

          {/* decorazioni */}
          <Pop className="absolute -left-[5vw] top-[5%] hidden w-[11vw] max-w-[150px] md:block" delay={0.3}>
            <Scribble kind="loops" tone="pink" w={170} h={60} seed={5} strokeWidth={9} className="w-full -rotate-[12deg]" />
          </Pop>
          <Pop className="absolute -right-2 -top-1 w-[17vw] max-w-[120px] md:right-[3%] md:top-[6%] md:w-[11vw]" delay={0.45} from={6}>
            <HandDrawnFlower variant="daisy" seed={4} tone="pink" className="w-full" />
          </Pop>

          <div className="relative px-1 pb-[clamp(2.6rem,6vw,4.5rem)] pt-[clamp(3rem,7vw,5.5rem)] md:px-[5%]">
            <header className="mb-[clamp(2.6rem,6vw,4.8rem)] text-center">
              <Reveal>
                <h2 id="process-title" className="type-hand text-[clamp(3.2rem,10.4vw,6.2rem)] -rotate-1">
                  {c.title}
                </h2>
              </Reveal>
              <Reveal delay={0.12} className="mt-2">
                <p className="type-note relative mx-auto inline-block rotate-1 text-[1.65rem] md:text-[2rem]">
                  {c.subtitle}
                  <HandUnderline seed={9} amp={2.4} width={2.4} delay={0.7} className="-bottom-2 h-3" />
                </p>
              </Reveal>
            </header>

            <ol
              className="process-list relative grid list-none gap-y-9 p-0 md:grid-cols-2 md:gap-x-[6%] md:gap-y-14 xl:grid-cols-3"
              style={{ '--circle': 'clamp(4.2rem, 15vw, 5.9rem)' } as React.CSSProperties}
            >
              <DottedTrail />
              {processSteps.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.n}
                  delay={(i % 3) * 0.1}
                  className="relative flex items-start gap-[clamp(1rem,2.4vw,1.6rem)]"
                  style={{ marginTop: `calc(${OFFSETS[i]}px * var(--wob, 0))` }}
                >
                  <span className="relative shrink-0" style={{ width: 'var(--circle)', rotate: `${TILTS[i]}deg` }}>
                    <WhiteNode className="!w-full" style={{ width: '100%' }} />
                    <Doodle
                      kind={s.doodle}
                      blob={s.blob}
                      seed={i + 1}
                      delay={0.3 + (i % 3) * 0.1}
                      className="absolute left-[13%] top-[13%] h-[74%] w-[74%]"
                    />
                  </span>
                  <div className="min-w-0 pt-1">
                    <p className="type-hand text-[2.1rem] leading-none">{s.n}</p>
                    <h3 className="mt-1 font-display text-[1.4rem] font-medium leading-tight tracking-[-0.01em] md:text-[1.6rem]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 max-w-[19rem] text-[1.06rem] leading-snug md:text-[1.12rem]">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <ArtistGreeter slot="process" />
    </section>
  )
}
