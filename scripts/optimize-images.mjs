/**
 * Ottimizzazione delle fotografie.
 *
 *   npm run images:optimize
 *
 * Legge le foto (JPG, PNG, WebP, TIFF, HEIC non supportato da sharp di default)
 * da DUE cartelle, se esistono:
 *   - photos-originali/   ← consigliata: gli originali restano fuori da public/
 *                           e non finiscono nel sito pubblicato
 *   - public/images/      ← va bene anche qui (la struttura è la stessa)
 *
 * Per ogni foto genera, in public/images/_opt/, versioni responsive in AVIF e
 * WebP (480, 800, 1200, 1600, 2000 px) più un JPEG/PNG di riserva, e scrive
 * src/data/images.manifest.json. Il componente <Photo> lo legge da solo e usa
 * <picture> con srcset/sizes: nei file di dati basta indicare il percorso
 * logico, es. '/images/gallery/characters/characters-01.jpg'.
 *
 * Il percorso logico è '/images/' + percorso del file relativo alla cartella
 * di partenza (photos-originali/gallery/characters/characters-01.jpg → /images/gallery/characters/characters-01.jpg).
 * Gli SVG (segnaposto, decorazioni) vengono ignorati.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const SOURCES = [join(root, 'photos-originali'), join(root, 'public/images')]
const OUT = join(root, 'public/images/_opt')
const MANIFEST = join(root, 'src/data/images.manifest.json')

const WIDTHS = [480, 800, 1200, 1600, 2000]
const FALLBACK_MAX = 1600
const QUALITY = { avif: 52, webp: 78, jpeg: 82 }
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif'])

const force = process.argv.includes('--force')

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (p === OUT || name.startsWith('.')) continue
    const st = statSync(p)
    if (st.isDirectory()) { if (!name.startsWith('_')) yield* walk(p) }
    else if (EXT.has(extname(name).toLowerCase())) yield p
  }
}

// Una foto è "già aggiornata" se il file originale ha la stessa firma (dimensione + data) di quando
// l'ho ottimizzata: così si accorge anche di una foto sostituita con un file più vecchio o della stessa data.
const previous = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
let sameSource = false
const upToDate = (out) => !force && sameSource && existsSync(out)

const manifest = {}
const seen = new Set()
let made = 0
let reused = 0

for (const base of SOURCES.filter(existsSync)) {
  for (const file of walk(base)) {
    const rel = relative(base, file).split('\\').join('/')
    const key = '/images/' + rel
    if (seen.has(key)) {
      console.warn(`! ${key} compare in due cartelle: uso la prima trovata.`)
      continue
    }
    seen.add(key)

    const noExt = rel.replace(/\.[^.]+$/, '')
    const st = statSync(file)
    const source = `${st.size}-${Math.round(st.mtimeMs)}`
    sameSource = previous[key]?.source === source
    const input = sharp(file, { failOn: 'none' }).rotate() // rispetta l'orientamento EXIF
    const meta = await sharp(file, { failOn: 'none' }).metadata()
    const swap = (meta.orientation ?? 1) >= 5 // foto scattata in verticale: larghezza e altezza si scambiano
    const W = swap ? meta.height : meta.width
    const H = swap ? meta.width : meta.height
    const hasAlpha = Boolean(meta.hasAlpha)

    // larghezze più piccole dell'originale + la massima disponibile (mai ingrandire)
    const uniq = [...new Set([...WIDTHS.filter((w) => w < W), Math.min(W, WIDTHS.at(-1))])].sort((a, b) => a - b)

    mkdirSync(join(OUT, dirname(noExt)), { recursive: true })
    const variants = []
    for (const w of uniq) {
      const stem = `${noExt}-${w}`
      const row = { width: w, webp: `/images/_opt/${stem}.webp`, avif: `/images/_opt/${stem}.avif` }
      for (const fmt of ['webp', 'avif']) {
        const out = join(OUT, `${stem}.${fmt}`)
        if (upToDate(out)) { reused++; continue }
        const pipe = input.clone().resize({ width: w, withoutEnlargement: true })
        await (fmt === 'webp' ? pipe.webp({ quality: QUALITY.webp, effort: 5 }) : pipe.avif({ quality: QUALITY.avif, effort: 4 })).toFile(out)
        made++
      }
      variants.push(row)
    }

    // file di riserva per i browser che non leggono AVIF/WebP
    const fbExt = hasAlpha ? 'png' : 'jpg'
    const fbW = Math.min(W, FALLBACK_MAX)
    const fbRel = `/images/_opt/${noExt}-fallback.${fbExt}`
    const fbOut = join(OUT, `${noExt}-fallback.${fbExt}`)
    if (upToDate(fbOut)) reused++
    else {
      const pipe = input.clone().resize({ width: fbW, withoutEnlargement: true })
      await (hasAlpha ? pipe.png({ compressionLevel: 9 }) : pipe.jpeg({ quality: QUALITY.jpeg, mozjpeg: true })).toFile(fbOut)
      made++
    }

    manifest[key] = { width: W, height: H, variants, fallback: fbRel, source }
    console.log(`✓ ${key}  ${W}×${H}  → ${uniq.join('/')} px${hasAlpha ? '  (trasparenza)' : ''}`)
  }
}

// ripulisce dai file generati quelli di foto che non esistono più
if (existsSync(OUT)) {
  const keep = new Set()
  for (const e of Object.values(manifest)) {
    keep.add(e.fallback)
    for (const v of e.variants) { keep.add(v.webp); keep.add(v.avif) }
  }
  const sweep = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      if (statSync(p).isDirectory()) { sweep(p); if (!readdirSync(p).length) rmSync(p, { recursive: true }) }
      else if (!keep.has('/' + relative(join(root, 'public'), p).split('\\').join('/'))) rmSync(p)
    }
  }
  sweep(OUT)
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
const before = existsSync(MANIFEST) ? readFileSync(MANIFEST, 'utf8') : ''
const next = JSON.stringify(sorted, null, 2) + '\n'
if (before !== next) writeFileSync(MANIFEST, next)

const n = Object.keys(sorted).length
console.log(n ? `\nFatto: ${n} foto, ${made} file nuovi, ${reused} già aggiornati.` : '\nNessuna foto raster trovata (gli SVG segnaposto vengono ignorati). Metti i JPG/PNG in photos-originali/<cartella>/ e rilancia.')
