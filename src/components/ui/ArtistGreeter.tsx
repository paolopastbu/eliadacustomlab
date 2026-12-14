import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import greeterManifest from '../../data/greeters.manifest.json'
import { greeters, greetersEnabled, type GreeterSlot } from '../../data/greeters'
import { useMotionOk } from '../../hooks/useMotionOk'
import { asset } from '../../lib/assets'
import { cn } from '../../lib/cn'

interface ManifestEntry {
  width: number
  height: number
  webp: string
  still: string
}
const manifest = greeterManifest as Record<string, ManifestEntry>

const ease = [0.22, 0.8, 0.28, 1] as [number, number, number, number]

/** i nomi dei file possono contenere spazi o apostrofi: vanno codificati nell'URL */
const url = (p: string) => asset(encodeURI(p))

/**
 * L'artista che spunta dal bordo destro, nell'angolo in basso a destra di una sezione
 * (il componente va messo come ultimo figlio della <section>, che deve essere `relative`).
 *
 * - decorativa: aria-hidden, nessun testo alternativo, non intercetta click né tocchi
 * - quelle sotto la piega si scaricano solo quando la sezione si avvicina (loading="lazy")
 *   ed entrano con una piccola scivolata quando compaiono sullo schermo
 * - quella della hero aspetta che la pagina sia caricata, così non rallenta il resto
 * - con "riduci movimento" mostra un fotogramma fermo invece dell'animazione
 * - se `npm run greeters:optimize` non è stato lanciato usa la GIF originale
 */
export function ArtistGreeter({ slot }: { slot: GreeterSlot }) {
  const cfg = greeters[slot]
  const ok = useMotionOk()
  const isHero = slot === 'hero'
  const [ready, setReady] = useState(!isHero)

  useEffect(() => {
    if (!isHero || !greetersEnabled || cfg.enabled === false) return
    let t = 0
    const show = () => {
      t = window.setTimeout(() => setReady(true), 700)
    }
    if (document.readyState === 'complete') show()
    else window.addEventListener('load', show, { once: true })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', show)
    }
  }, [isHero, cfg.enabled])

  if (!greetersEnabled || cfg.enabled === false || !ready) return null

  const m = manifest[slot]

  return (
    <motion.div
      className={cn('greeter', isHero && 'greeter--hero')}
      aria-hidden="true"
      data-greeter={slot}
      initial={ok ? { opacity: 0, x: '35%' } : false}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease }}
    >
      <picture>
        {m && <source media="(prefers-reduced-motion: reduce)" srcSet={url(m.still)} type="image/webp" />}
        <img
          src={url(m ? m.webp : cfg.src)}
          alt=""
          width={m?.width}
          height={m?.height}
          loading={isHero ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority="low"
          draggable={false}
        />
      </picture>
    </motion.div>
  )
}
