import { brand } from '../../data/brand'
import { BrushStroke } from '../decorations/BrushStroke'
import { Doodle } from '../decorations/Doodle'
import { PaperTexture } from '../decorations/PaperTexture'
import { Reveal } from '../ui/Reveal'
import { PaintSplats } from '../decorations/PaintSplats'
import { splats } from '../../data/splats'

/** Firma finale: la chiusura del sito è una riga scritta a mano. */
export function Footer() {
  return (
    <footer className="section bg-lime">
      <PaperTexture grain={null} mottle={0.06} />
      <PaintSplats items={splats.footer} />
      <div className="section-inner pb-12 pt-6 text-center md:pb-16">
        <Reveal>
          <p className="type-hand relative mx-auto inline-block max-w-[22ch] text-[clamp(2rem,6.4vw,4rem)] md:max-w-none">
            <span className="relative z-[1]">{brand.signature}</span>
            <BrushStroke
              tone="pink"
              w={640}
              h={34}
              seed={14}
              taper={0.4}
              className="absolute -bottom-1 left-0 z-0 w-full"
              style={{ opacity: 0.85 }}
            />
          </p>
          <Doodle kind="heart" blob="pink" seed={4} className="mx-auto mt-5 h-14 w-14 -rotate-6" />
        </Reveal>
        <p className="mt-6 font-display text-[0.8rem] uppercase tracking-[0.14em]">
          © {new Date().getFullYear()} {brand.name}
        </p>
      </div>
    </footer>
  )
}
