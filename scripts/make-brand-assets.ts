/**
 * Genera favicon.svg e apple-touch-icon.png dal fiore del logo.
 *   npx tsx scripts/make-brand-assets.ts
 * (L'immagine Open Graph si rigenera con scripts/make-og-image.mjs.)
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { flowerShape, loopPath } from '../src/lib/handDrawn'

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const f = flowerShape('bloom', 21)
const eye = loopPath(18, 18, 5, { turns: 2.4, drift: 0.55, wobble: 0.05, steps: 36, ox: 41, oy: 41 })

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#fea7ef"/>
  <g transform="translate(6 6) scale(.88)" stroke-linecap="round" stroke-linejoin="round" fill="none">
    ${f.petals.map((d) => `<path d="${d}" fill="#c4dc49" stroke="#090909" stroke-width="3.6"/>`).join('\n    ')}
    <path d="${eye}" stroke="#090909" stroke-width="3.4"/>
  </g>
</svg>
`
writeFileSync(join(pub, 'favicon.svg'), svg)
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(join(pub, 'apple-touch-icon.png'))
console.log('favicon.svg e apple-touch-icon.png generati')
