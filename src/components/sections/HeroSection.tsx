import { Fragment } from 'react'
import { motion } from 'motion/react'
import { brand } from '../../data/brand'
import { useMotionOk } from '../../hooks/useMotionOk'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandArrow } from '../decorations/HandArrow'
import { HandDrawnCircle } from '../decorations/HandDrawnCircle'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { MaskingTape } from '../decorations/MaskingTape'
import { PaperTexture } from '../decorations/PaperTexture'
import { PaintBlot } from '../decorations/PaintBlot'
import { Scribble } from '../decorations/Scribble'
import { Note } from '../ui/Note'
import { Photo } from '../ui/Photo'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { Pop } from '../ui/Pop'

const ease = [0.22, 0.8, 0.28, 1] as [number, number, number, number]

export function HeroSection() {
  const ok = useMotionOk()
  const { titleLines, circledLine, tagline, subtitle, cutout } = brand.hero

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="section bg-pink"
      style={{ minHeight: 'min(46rem, calc(100svh - var(--header-h)))' }}
    >
      <PaperTexture grain="coarse" grainStrength={0.6} mottle={0.14} />

      {/* nastro che attraversa la linea dell'header */}
      <Pop className="absolute left-[8%] top-0 z-[3] w-[34vw] max-w-[250px] min-w-[120px] lg:left-[27%]" delay={0.1} from={-3}>
        <MaskingTape tone="cream" w={250} h={72} seed={4} rotate={-2.5} style={{ translate: '0 -34%' }} />
      </Pop>

      {/* decorazioni */}
      <Pop className="absolute -left-[16vw] bottom-[6%] z-[1] w-[44vw] max-w-[260px] md:-left-[3vw] md:bottom-[12%] md:w-[19vw]" delay={0.5}>
        <HandDrawnFlower variant="bloom" seed={21} tone="lime" className="w-full" />
      </Pop>
      <Pop className="absolute right-[27vw] bottom-[2%] z-[1] w-[22vw] max-w-[190px] md:right-[19%] md:bottom-[6%] md:w-[10vw]" delay={0.7}>
        <HandDrawnFlower variant="stemmed" seed={8} tone="lime" className="w-full" />
      </Pop>
      <Pop className="absolute -right-[5vw] top-[9%] z-[1] w-[40vw] max-w-[290px] md:right-[-2vw] md:top-[16%] md:w-[19vw]" delay={0.6} from={4}>
        <Scribble kind="zigzag" tone="lime" tone2="white" w={260} h={110} seed={14} strokeWidth={12} className="w-full rotate-[14deg]" />
      </Pop>
      <Pop className="absolute left-[7%] top-[24%] z-[1] hidden w-12 md:block lg:left-[11%]" delay={1.2}>
        <HandStar kind="five" size={48} seed={5} fillTone="yellow" delay={1.4} />
      </Pop>
      <Pop className="absolute right-[12%] top-[58%] z-[1] hidden w-10 md:block" delay={1.3}>
        <HandStar kind="spark" size={40} seed={3} delay={1.5} />
      </Pop>
      <Pop className="absolute left-[24%] top-[70%] z-[1] hidden w-24 md:block" delay={0.9}>
        <PaintBlot tone="yellow" r={34} seed={5} splatter={5} className="w-full" />
      </Pop>

      <div className="section-inner relative flex min-h-[inherit] flex-col items-center justify-center py-16 text-center md:py-24">
        <h1 id="hero-title" className="type-hero text-[clamp(3.4rem,18.4vw,10.5rem)] md:text-[16vw] lg:text-[clamp(5rem,12.8vw,12.5rem)]">
          {titleLines.map((line, i) => {
            const circled = i === circledLine
            const inner = (
              <motion.span
                className="block"
                initial={ok ? { opacity: 0, y: 28, rotate: i % 2 ? 1.5 : -1.5 } : false}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.16, ease }}
              >
                {line}
              </motion.span>
            )
            const sep = i < titleLines.length - 1 ? ' ' : null // spazio tra le righe per i lettori di schermo
            return circled ? (
              <Fragment key={line}>
                <span className="relative block w-max max-w-full" style={{ marginInline: 'auto' }}>
                  {inner}
                  <HandDrawnCircle seed={31} inset="-22% -8% -18% -8%" delay={0.95} immediate width={3.2} />
                </span>
                {sep}
              </Fragment>
            ) : (
              <Fragment key={line}>
                <span className="block">{inner}</span>
                {sep}
              </Fragment>
            )
          })}
        </h1>

        <motion.div
          className="relative mt-9 md:mt-14"
          initial={ok ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease }}
        >
          <p className="type-hand relative z-[1] -rotate-2 text-[clamp(1.7rem,5.6vw,3.2rem)]">
            {tagline}
            <BrushStroke
              tone="yellow"
              w={420}
              h={34}
              seed={9}
              taper={0.4}
              className="absolute -bottom-[0.18em] left-[2%] -z-10 w-[96%]"
              style={{ opacity: 0.95 }}
            />
          </p>
          {subtitle && (
            <p className="relative mx-auto mt-5 w-fit">
              <Note rotate={1.5} className="!text-[1.5rem] md:!text-[1.85rem]">
                {subtitle}
              </Note>
              <HandArrow
                w={70}
                h={54}
                seed={12}
                curve={0.3}
                flipY
                delay={1.8}
                className="absolute -left-[3.1rem] -top-[2.5rem] hidden w-14 sm:block"
              />
            </p>
          )}
        </motion.div>
      </div>

      <ArtistGreeter slot="hero" />

      {cutout && (
        <Pop className="absolute bottom-0 right-[2%] z-[2] hidden w-[22vw] max-w-[360px] lg:block" delay={0.8}>
          <Photo src={cutout.src} alt={cutout.alt} priority fit="contain" className="!overflow-visible" />
        </Pop>
      )}
    </section>
  )
}
