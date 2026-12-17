/**
 * Genera i segnaposto SVG delle fotografie (public/images/**).
 * NON sono fotografie: sono riquadri di carta con un'etichetta "foto da
 * sostituire", il nome del file atteso e le proporzioni consigliate.
 *
 *   npx tsx scripts/make-placeholders.ts
 *
 * Quando hai la foto vera, salvala con lo stesso nome (es. characters-01.jpg)
 * e aggiorna il `src` nel file dati corrispondente.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { doodlePaths, type DoodleKind } from '../src/lib/doodles'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

type Tone = 'pink' | 'lime' | 'yellow' | 'cream' | 'lilac' | 'peach'
const TONES: Record<Tone, string> = {
  pink: '#f6c8ee',
  lime: '#d8e68a',
  yellow: '#ffe28a',
  cream: '#f4ecd2',
  lilac: '#d9cdf0',
  peach: '#f7cfae',
}

interface Spec {
  file: string
  w: number
  h: number
  tone: Tone
  label: string
  hint: string
  doodle: DoodleKind
}

const specs: Spec[] = [
  // hero / contact
  { file: 'hero/contact-sneaker.svg', w: 1200, h: 1200, tone: 'pink', label: 'CONTATTI · SNEAKER', hint: 'quadrata 1:1 · una tua sneaker', doodle: 'sneaker' },
  { file: 'hero/contact-detail.svg', w: 900, h: 900, tone: 'yellow', label: 'CONTATTI · DETTAGLIO', hint: 'quadrata 1:1 · particolare', doodle: 'star' },
]

function svgFor(s: Spec): string {
  const { w, h } = s
  const u = Math.min(w, h)
  const dsize = u * 0.46
  const paths = doodlePaths(s.doodle, s.file)
  const dx = (w - dsize) / 2
  const dy = h * 0.5 - dsize * 0.62
  const fs = Math.max(26, Math.round(u * 0.04))
  const stripe = 'rgba(9,9,9,0.07)'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <title>Segnaposto: ${s.label} (foto da sostituire)</title>
  <defs>
    <pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="26" height="26" fill="${TONES[s.tone]}"/>
      <rect width="3" height="26" fill="${stripe}"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#p)"/>
  <rect x="${u * 0.035}" y="${u * 0.035}" width="${w - u * 0.07}" height="${h - u * 0.07}" fill="none" stroke="#090909" stroke-width="${Math.max(3, u * 0.004)}" stroke-dasharray="${u * 0.02} ${u * 0.016}" opacity=".55"/>
  <g transform="translate(${dx} ${dy}) scale(${dsize / 64})" fill="none" stroke="#090909" stroke-linecap="round" stroke-linejoin="round" opacity=".78">
    ${paths.map((p) => `<path d="${p.d}" stroke-width="${p.thin ? 1.3 : 2.1}"/>`).join('\n    ')}
  </g>
  <g font-family="'Courier New', Courier, monospace" text-anchor="middle" fill="#090909">
    <text x="${w / 2}" y="${h * 0.5 + dsize * 0.62 + fs * 1.5}" font-size="${fs}" font-weight="700" letter-spacing="2">${s.label}</text>
    <text x="${w / 2}" y="${h * 0.5 + dsize * 0.62 + fs * 2.9}" font-size="${Math.round(fs * 0.72)}" opacity=".75">${s.hint}</text>
  </g>
  <g transform="translate(${w / 2} ${u * 0.035 + fs * 1.5})" font-family="'Courier New', Courier, monospace" text-anchor="middle">
    <text font-size="${Math.round(fs * 0.62)}" font-weight="700" fill="#090909" letter-spacing="1.5">FOTO DA SOSTITUIRE</text>
  </g>
  <text x="${w / 2}" y="${h - u * 0.06}" text-anchor="middle" font-family="'Courier New', Courier, monospace" font-size="${Math.round(fs * 0.55)}" fill="#090909" opacity=".6">${s.file.split('/').pop()} · ${w}×${h}</text>
</svg>
`
}

for (const s of specs) {
  const out = join(root, s.file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, svgFor(s))
}
console.log(`Generati ${specs.length} segnaposto in public/images/`)
