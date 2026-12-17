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
  // projects
  { file: 'projects/custom-01-main.svg', w: 1100, h: 1210, tone: 'peach', label: 'CUSTOM 01 · PRINCIPALE', hint: 'circa 10:11 · sneaker finita', doodle: 'sneaker' },
  { file: 'projects/custom-01-detail.svg', w: 900, h: 900, tone: 'lime', label: 'CUSTOM 01 · DETTAGLIO', hint: 'quadrata 1:1 · particolare dipinto', doodle: 'star' },
  { file: 'projects/custom-02-main.svg', w: 1200, h: 1200, tone: 'lilac', label: 'CUSTOM 02 · PRINCIPALE', hint: 'quadrata 1:1 · sneaker finita', doodle: 'sneaker' },
  { file: 'projects/custom-02-detail.svg', w: 900, h: 900, tone: 'yellow', label: 'CUSTOM 02 · DETTAGLIO', hint: 'quadrata 1:1 · particolare dipinto', doodle: 'star' },
  { file: 'projects/custom-02-wip-01.svg', w: 800, h: 1000, tone: 'cream', label: 'CUSTOM 02 · IN LAVORAZIONE', hint: '4:5 · work in progress', doodle: 'brush' },
  { file: 'projects/custom-03-main.svg', w: 1080, h: 1200, tone: 'pink', label: 'CUSTOM 03 · PRINCIPALE', hint: 'circa 9:10 · sneaker finita', doodle: 'sneaker' },
  { file: 'projects/custom-03-detail.svg', w: 900, h: 900, tone: 'peach', label: 'CUSTOM 03 · DETTAGLIO', hint: 'quadrata 1:1 · particolare dipinto', doodle: 'heart' },
  // gallery — una cartella per sottosezione (3 foto ciascuna); le forme seguono i `layout` di src/data/gallery.ts
  { file: 'gallery/bambini/bambini-01.svg', w: 960, h: 1500, tone: 'yellow', label: 'BAMBINI 01', hint: 'verticale 2:3', doodle: 'star' },
  { file: 'gallery/bambini/bambini-02.svg', w: 960, h: 1500, tone: 'yellow', label: 'BAMBINI 02', hint: 'verticale 2:3', doodle: 'star' },
  { file: 'gallery/bambini/bambini-03.svg', w: 960, h: 1500, tone: 'yellow', label: 'BAMBINI 03', hint: 'verticale 2:3', doodle: 'star' },
  // behind the scenes
  { file: 'process/scene-01-sketch.svg', w: 960, h: 1200, tone: 'cream', label: 'BOZZETTO SU CARTA', hint: 'verticale 4:5 · schizzo', doodle: 'pencil' },
  { file: 'process/scene-02-brushes.svg', w: 1200, h: 960, tone: 'lime', label: 'MATITE E PENNELLI', hint: 'orizzontale 5:4 · tavolo di lavoro', doodle: 'brush' },
  { file: 'process/scene-03-wip.svg', w: 1000, h: 1000, tone: 'pink', label: 'SCARPA A META', hint: 'quadrata 1:1 · lavorazione', doodle: 'sneaker' },
  { file: 'process/scene-04-hands.svg', w: 960, h: 1200, tone: 'yellow', label: 'LE MANI AL LAVORO', hint: 'verticale 4:5 · mentre dipingi', doodle: 'brush' },
  { file: 'process/scene-05-detail.svg', w: 1200, h: 960, tone: 'peach', label: 'IL TOCCO FINALE', hint: 'orizzontale 5:4 · dettaglio', doodle: 'star' },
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
