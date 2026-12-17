import { MotionConfig } from 'motion/react'
import { RoughFilters } from './components/decorations/RoughFilters'
import { Header } from './components/sections/Header'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { HandmadeProcessSection } from './components/sections/HandmadeProcessSection'
import { FeaturedProjectSection } from './components/sections/FeaturedProjectSection'
import { PhotoArchiveSection } from './components/sections/PhotoArchiveSection'
import { BehindTheScenesSection } from './components/sections/BehindTheScenesSection'
import { ContactSection } from './components/sections/ContactSection'
import { Footer } from './components/sections/Footer'
import { projects } from './data/projects'
import { copy } from './data/copy'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RoughFilters />
      <a href="#main" className="skip-link">
        Vai al contenuto
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <HandmadeProcessSection />
        {/* Le creazioni in evidenza condividono un solo titolo accessibile */}
        <section aria-labelledby="works-title">
          <h2 id="works-title" className="sr-only">
            {copy.works.srTitle}
          </h2>
          {projects.map((p, i) => (
            <FeaturedProjectSection key={p.id} project={p} index={i} />
          ))}
        </section>
        <PhotoArchiveSection />
        <BehindTheScenesSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  )
}
