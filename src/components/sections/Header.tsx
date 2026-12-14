import { brand } from '../../data/brand'
import { BrandMark } from '../decorations/BrandMark'
import { SectionDivider } from '../decorations/SectionDivider'

/** Scroll fluido verso i contatti + focus sulla sezione per chi usa la tastiera. */
export function goToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById('contact')
  if (!target) return
  e.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  target.focus({ preventScroll: true })
  history.replaceState(null, '', '#contact')
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-yellow lg:relative" style={{ height: 'var(--header-h)' }}>
      <div className="section-inner flex h-full items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${brand.nameLines.join(' ')} — torna all'inizio`}
          className="group flex items-center gap-2.5 no-underline sm:gap-3.5"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[24deg] sm:h-11 sm:w-11 lg:h-14 lg:w-14" />
          <span className="type-hand block text-[1.3rem] uppercase leading-[0.86] tracking-[-0.005em] sm:text-[1.6rem] lg:text-[2.1rem]">
            {brand.nameLines[0]}
            <br />
            {brand.nameLines[1]}
          </span>
        </a>

        <a href="#contact" onClick={goToContact} className="btn-pill whitespace-nowrap text-[0.78rem] sm:text-[0.9rem]">
          {brand.headerCta}
        </a>
      </div>
      <SectionDivider
        seed={11}
        className="absolute inset-x-[var(--gutter)] bottom-0 translate-y-1/2"
        draw={false}
      />
    </header>
  )
}
