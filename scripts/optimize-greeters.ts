/**
 * Prepara le GIF dell'artista (src/data/greeters.ts) per il sito.
 *
 *   npm run greeters:optimize
 *
 * Per ogni GIF crea in public/images/_static/greeters/:
 *   <slot>.webp        versione animata, circa metà peso e con bordi più morbidi
 *   <slot>-still.webp  fotogramma fermo (quello più "pieno") per chi ha "riduci movimento"
 * e scrive src/data/greeters.manifest.json con le dimensioni di ogni GIF.
 *
 * Rilancialo ogni volta che aggiungi, sostituisci o rinomini una GIF.
 * Se una GIF non è nel manifest il sito la usa com'è (funziona, ma pesa di più).
 */
import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import sharp from 'sharp'
import { greeters } from '../src/data/greeters.ts'

const root = resolve(import.meta.dirname, '..')
const outDir = join(root, 'public/images/_static/greeters')
const manifestPath = join(root, 'src/data/greeters.manifest.json')

const QUALITY = { quality: 80, alphaQuality: 90, effort: 5 }

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

const manifest: Record<string, { width: number; height: number; webp: string; still: string; stillFrame: number }> = {}
let gifBytes = 0
let webpBytes = 0
let problems = 0

for (const [slot, cfg] of Object.entries(greeters)) {
  const input = join(root, 'public', cfg.src)
  if (!existsSync(input)) {
    console.error(`✖ ${slot}: manca il file ${cfg.src}`)
    problems++
    continue
  }
  const meta = await sharp(input, { animated: true }).metadata()
  const width = meta.width ?? 0
  const height = meta.pageHeight ?? meta.height ?? 0
  const pages = meta.pages ?? 1

  // il fotogramma fermo è quello con più superficie disegnata (la figura intera, non solo i capelli)
  let best = 0
  let bestArea = -1
  for (let p = 0; p < pages; p++) {
    const { data } = await sharp(input, { page: p }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    let area = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] > 128) area++
    if (area > bestArea) {
      bestArea = area
      best = p
    }
  }

  const webpFile = join(outDir, `${slot}.webp`)
  const stillFile = join(outDir, `${slot}-still.webp`)
  await sharp(input, { animated: true }).webp({ ...QUALITY, loop: 0 }).toFile(webpFile)
  await sharp(input, { page: best }).webp({ quality: 90, alphaQuality: 100, effort: 5 }).toFile(stillFile)

  manifest[slot] = {
    width,
    height,
    webp: `/images/_static/greeters/${slot}.webp`,
    still: `/images/_static/greeters/${slot}-still.webp`,
    stillFrame: best,
  }
  gifBytes += statSync(input).size
  webpBytes += statSync(webpFile).size + statSync(stillFile).size
  console.log(
    `✓ ${slot.padEnd(14)} ${width}×${height}  ${pages} fotogrammi  GIF ${Math.round(statSync(input).size / 1024)} KB → WebP ${Math.round(statSync(webpFile).size / 1024)} KB  (fermo: fotogramma ${best})`,
  )
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nGIF originali ${(gifBytes / 1048576).toFixed(1)} MB → WebP animate + fotogrammi fermi ${(webpBytes / 1048576).toFixed(1)} MB`)
if (problems) {
  console.error(`${problems} problemi: controlla i percorsi in src/data/greeters.ts`)
  process.exit(1)
}
