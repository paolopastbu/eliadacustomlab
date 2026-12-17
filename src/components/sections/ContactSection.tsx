import { copy } from '../../data/copy'
import {
  activeChannels,
  channelCta,
  channelDisplay,
  channelHref,
} from '../../data/contacts'
import { BrushStroke } from '../decorations/BrushStroke'
import { HandDrawnFlower } from '../decorations/HandDrawnFlower'
import { HandStar } from '../decorations/HandStar'
import { MaskingTape } from '../decorations/MaskingTape'
import { PaperTexture } from '../decorations/PaperTexture'
import { ArtistGreeter } from '../ui/ArtistGreeter'
import { SocialIcon, isSocialKind } from '../ui/SocialIcon'
import { Scribble } from '../decorations/Scribble'
import { EditorialFrame } from '../ui/EditorialFrame'
import { Photo } from '../ui/Photo'
import { PolaroidPhoto } from '../ui/PolaroidPhoto'
import { Pop } from '../ui/Pop'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { splats } from '../../data/splats'

export function ContactSection() {
  const c = copy.contact
  const photos = { main: c.photo, small: c.photoSecondary }
  // Instagram e TikTok hanno il loro pulsante con il logo; gli altri canali (se compilati) restano link di testo
  const socials = activeChannels.filter((ch) => isSocialKind(ch.kind))
  const others = activeChannels.filter((ch) => !isSocialKind(ch.kind))

  return (
    <section id={c.id} tabIndex={-1} aria-labelledby="contact-title" className="section has-greeter bg-lime outline-none">
      <PaperTexture grain={null} mottle={0.06} />
      <PaintSplats items={splats.contact} />
      <div className="section-inner pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(3.4rem,8vw,6.5rem)]">
        <EditorialFrame
          mediaSide="right"
          split={50}
          node="bottom"
          mediaRatio="1 / 1"
          seed={81}
          className="frame--overlap"
          head={
            <Reveal>
              <h2 id="contact-title" className="type-hand -rotate-1 text-[clamp(3rem,10vw,5.6rem)]">
                {c.title}
              </h2>
            </Reveal>
          }
          body={
            <div className="max-w-[31rem]">
              <div className="type-body space-y-4">
                {c.paragraphs.map((p, i) => (
                  <Reveal key={i} as="p" delay={i * 0.08}>
                    {p}
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.2} className="mt-9">
                {activeChannels.length === 0 && (
                  <p className="type-note text-[1.4rem]">
                    {import.meta.env.DEV
                      ? 'Nessun contatto configurato: compila src/data/contacts.ts.'
                      : 'I miei contatti arrivano a breve.'}
                  </p>
                )}

                {socials.length > 0 && (
                  <ul className="flex list-none flex-col items-start gap-3.5 p-0">
                    {socials.map((ch) => (
                      <li key={ch.kind} className="max-w-full">
                        <a
                          className="btn-pill btn-pill--ink btn-pill--social"
                          href={channelHref(ch)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${channelCta(ch)}, ${channelDisplay(ch)} (si apre in una nuova scheda)`}
                        >
                          {isSocialKind(ch.kind) && <SocialIcon kind={ch.kind} className="btn-social-icon" />}
                          {channelCta(ch)}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {others.length > 0 && (
                  <ul className="mt-6 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
                    {others.map((ch) => (
                      <li key={ch.kind}>
                        <a
                          className="link-ink font-display text-[1rem]"
                          href={channelHref(ch)}
                          {...(ch.kind === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          <span className="uppercase tracking-[0.04em]">{ch.label}</span>{' '}
                          <span className="opacity-75">{channelDisplay(ch)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          }
          media={
            <>
              {/* composizione: foto principale + dettaglio ruotato, annotazione a lato */}
              <Photo src={photos.main.src} alt={photos.main.alt} placeholder fill sizes="(min-width: 1024px) 48vw, 100vw" />
              <Pop className="absolute -left-[3%] -top-[5.2%] z-10 w-[26%] max-w-[170px]" delay={0.2} from={-4}>
                <MaskingTape tone="cream" w={170} h={62} seed={9} rotate={-4} />
              </Pop>
              <Reveal
                className="absolute -bottom-6 right-[4%] z-10 w-[36%] max-w-[240px] lg:bottom-[6%] lg:right-[-3%]"
                delay={0.25}
                rotate={5}
              >
                <PolaroidPhoto
                  src={photos.small.src}
                  alt={photos.small.alt}
                  placeholder
                  ratio="1 / 1"
                  frame="polaroid"
                  tape="top"
                  tapeTone="pink"
                  rotate={4}
                  caption="Hand-painted"
                  seed={6}
                  sizes="(min-width: 1024px) 18vw, 36vw"
                />
              </Reveal>
            </>
          }
          decor={
            <>
              <Pop className="absolute right-[1%] top-[-2.6rem] z-[5] w-14 lg:right-auto lg:left-[38%] lg:top-[-3.4rem]" delay={0.4}>
                <HandStar kind="five" size={56} seed={11} fillTone="pink" delay={0.7} />
              </Pop>
              <Pop className="absolute bottom-[8%] left-[45%] z-[5] hidden w-[9%] lg:block" delay={0.5}>
                <HandDrawnFlower variant="bloom" seed={38} tone="pink" className="w-full" />
              </Pop>
              <Pop className="absolute -bottom-[2.6rem] left-[3%] z-[5] hidden w-[14%] max-w-[170px] lg:block" delay={0.6} from={5}>
                <Scribble kind="wave" tone="pink" w={200} h={50} seed={3} strokeWidth={9} className="w-full -rotate-[9deg]" />
              </Pop>
              <Pop className="absolute -bottom-[3.2rem] left-[26%] z-[5] hidden w-[16%] max-w-[210px] lg:block" delay={0.7}>
                <BrushStroke tone="yellow" w={270} h={40} seed={77} className="w-full rotate-[2deg]" />
              </Pop>
            </>
          }
        />
      </div>
      <ArtistGreeter slot="contact" />
    </section>
  )
}
