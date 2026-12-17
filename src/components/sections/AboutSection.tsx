import { copy } from '../../data/copy'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { MaskingTape } from '../decorations/MaskingTape'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { EditorialFrame } from '../ui/EditorialFrame'
import { Note } from '../ui/Note'
import { Photo } from '../ui/Photo'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { splats } from '../../data/splats'

export function AboutSection() {
  const c = copy.about
  return (
    <section id={c.id} aria-labelledby="about-title" className="section has-greeter bg-lime">
      <PaperTexture grain={null} mottle={0.07} />
      <PaintSplats items={splats.about} />
      <div className="section-inner pb-20 pt-[clamp(3.4rem,8vw,6.5rem)] lg:pb-28">
        <EditorialFrame
          mediaSide="right"
          split={54}
          node="bottom"
          mediaRatio="4 / 5"
          seed={21}
          head={
            <Reveal className="relative">
              <h2 id="about-title" className="type-hand -rotate-[1.5deg] text-[clamp(3rem,9.6vw,5.6rem)]">
                {c.title}
              </h2>
              <BrushStroke
                tone="yellow"
                w={300}
                h={40}
                seed={31}
                className="absolute -bottom-3 left-0 -z-10 w-[min(62%,19rem)] -rotate-[2deg]"
              />
            </Reveal>
          }
          body={
            <div className="type-body max-w-[27rem] space-y-4 xl:max-w-[29rem]">
              {c.paragraphs.map((p, i) => (
                <Reveal key={i} as="p" delay={i * 0.08}>
                  {p}
                </Reveal>
              ))}
            </div>
          }
          media={
            <>
              {/* foto principale: a filo con le linee, come nel riferimento */}
              <Photo
                src={c.photo.src}
                alt={c.photo.alt}
                placeholder={c.photo.placeholder}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              {/* nastro sull'angolo, a cavallo della linea */}
              <Pop className="absolute -right-[3%] -top-[4.4%] z-10 w-[26%] max-w-[170px] lg:-left-[3%] lg:right-auto lg:-top-[5.2%]" delay={0.2} from={-4}>
                <MaskingTape tone="lime" w={170} h={62} seed={2} rotate={5} />
              </Pop>
              {/* foto secondaria, appoggiata e leggermente ruotata */}
              <Reveal
                className="absolute -bottom-6 left-[3%] z-10 w-[50%] max-w-[320px] md:left-[-17%] md:bottom-[7%] md:w-[46%] lg:left-[3%] lg:w-[42%] xl:left-[-19%] xl:w-[46%]"
                delay={0.25}
                rotate={4}
              >
                <PolaroidPhoto
                  src={c.photoSecondary.src}
                  alt={c.photoSecondary.alt}
                  placeholder={c.photoSecondary.placeholder}
                  ratio="3 / 2"
                  frame="polaroid"
                  tape="top"
                  tapeTone="pink"
                  rotate={-4}
                  caption={c.photoSecondary.caption}
                  seed={3}
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              </Reveal>
              {/* annotazione sulla foto principale */}
              <Note
                rotate={-5}
                className="absolute bottom-[3.5%] right-[5%] z-10 rounded-sm bg-paper/90 px-3 py-1 !text-[1.25rem] md:!text-[1.5rem]"
              >
                {c.photo.note}
              </Note>
            </>
          }
          decor={
            <>
              <Pop className="absolute -top-8 right-[3%] z-[5] w-16 lg:right-auto lg:left-[44%] lg:top-[-3.2rem]" delay={0.4}>
                <HandStar kind="five" size={52} seed={3} fillTone="pink" delay={0.6} />
              </Pop>
              {/* fiore rosa disegnato a penna, sul bordo tra testo e foto */}
              <Pop className="absolute bottom-[3%] left-[31%] z-[4] hidden w-[6.5%] lg:block" delay={0.5}>
                <HandDrawnFlower variant="bloom" seed={6} tone="pink" className="w-full" />
              </Pop>
            </>
          }
        />
      </div>
      <ArtistGreeter slot="about" />
    </section>
  )
}
