/**
 * Controllo dei contenuti prima della pubblicazione.
 *
 *   npm run check:content            → elenca segnaposto e informazioni mancanti
 *   npm run check:content -- --strict → esce con errore se resta qualcosa da sistemare
 *
 * Non modifica nulla: legge solo i file in src/data e public/.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { brand } from '../src/data/brand.ts'
import { contactChannels, primaryChannel } from '../src/data/contacts.ts'
import { copy } from '../src/data/copy.ts'
import { galleryGroups } from '../src/data/gallery.ts'
import { greeters, greetersEnabled } from '../src/data/greeters.ts'
import { scenes } from '../src/data/process.ts'
import { projects } from '../src/data/projects.ts'

const root = resolve(import.meta.dirname, '..')
const strict = process.argv.includes('--strict')

type Level = 'error' | 'todo' | 'info'
const found: { level: Level; area: string; msg: string }[] = []
const add = (level: Level, area: string, msg: string) => found.push({ level, area, msg })

/* ---------- file di immagine ---------- */
const manifestPath = join(root, 'src/data/images.manifest.json')
const manifest: Record<string, unknown> = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, 'utf8'))
  : {}

function checkImage(area: string, src: string, placeholder: boolean | undefined, what: string) {
  const onDisk = existsSync(join(root, 'public', src.replace(/^\//, '')))
  const optimized = src in manifest
  if (!onDisk && !optimized) add('error', area, `file mancante: ${src} (${what})`)
  else if (placeholder) add('todo', area, `foto segnaposto da sostituire: ${what} → ${src}`)
  else if (/\.svg$/i.test(src) && /images\//.test(src)) add('info', area, `${what} usa ancora un SVG (${src}): è davvero la foto definitiva?`)
}

/* ---------- brand ---------- */
add('todo', 'Brand', `Nome nel footer e nelle anteprime social: "${brand.name}"; logo e titolo del sito: "${brand.nameLines.join(' ')}" (dal brief). Da confermare con l'artista quale usare ovunque.`)
if (!brand.hero.cutout) add('info', 'Hero', 'Nessun ritaglio fotografico in hero (facoltativo: brand.hero.cutout).')

/* ---------- About ---------- */
checkImage('About', copy.about.photo.src, copy.about.photo.placeholder, 'foto principale About')
checkImage('About', copy.about.photoSecondary.src, copy.about.photoSecondary.placeholder, 'foto secondaria About')

/* ---------- Contatti: foto ---------- */
checkImage('Contatti', copy.contact.photo.src, copy.contact.photo.placeholder, 'foto principale Contatti')
checkImage('Contatti', copy.contact.photoSecondary.src, copy.contact.photoSecondary.placeholder, 'foto secondaria Contatti')

/* ---------- Progetti ---------- */
for (const p of projects) {
  const area = `Progetto ${p.number}`
  if (p.placeholder) add('todo', area, `testi e nome segnaposto ("${p.name}"): scrivi THE IDEA e THE HANDWORK.`)
  for (const [k, t] of [['idea', p.idea], ['handwork', p.handwork]] as const) {
    if (/\(Testo da scrivere\.?\)/i.test(t)) add('todo', area, `il campo "${k}" contiene ancora "(Testo da scrivere.)"`)
  }
  checkImage(area, p.main.src, p.main.placeholder, 'foto principale')
  if (p.detail) checkImage(area, p.detail.src, p.detail.placeholder, 'foto di dettaglio')
  p.wip?.forEach((w, i) => checkImage(area, w.src, w.placeholder, `foto work in progress ${i + 1}`))
}

/* ---------- Archivio ---------- */
for (const grp of galleryGroups) {
  const area = `Archivio · ${grp.label}`
  const ok = grp.layout === 'row' ? [3, 4] : [3]
  if (!ok.includes(grp.photos.length)) add('error', area, `ha ${grp.photos.length} foto: il layout "${grp.layout}" ne prevede ${ok.join(' o ')} (src/data/gallery.ts)`)
  for (const g of grp.photos) {
    checkImage(area, g.src, g.placeholder, `foto ${g.id}`)
    if (!g.placeholder && /da sostituire/i.test(g.alt)) add('todo', area, `alt di ${g.id} contiene ancora "da sostituire"`)
    if (!g.placeholder && !g.title) add('todo', area, `${g.id}: manca il nome del soggetto (title), che va sotto la foto`)
  }
}

/* ---------- Behind the scenes ---------- */
for (const s of scenes) checkImage('Behind the scenes', s.src, s.placeholder, `scena "${s.id}"`)

/* ---------- GIF dell'artista ---------- */
const greeterManifestPath = join(root, 'src/data/greeters.manifest.json')
const greeterManifest: Record<string, unknown> = existsSync(greeterManifestPath)
  ? JSON.parse(readFileSync(greeterManifestPath, 'utf8'))
  : {}
for (const [slot, g] of Object.entries(greeters)) {
  if (!greetersEnabled || g.enabled === false) continue
  if (!existsSync(join(root, 'public', g.src.replace(/^\//, '')))) {
    add('error', 'GIF artista', `manca il file della GIF "${slot}": ${g.src}`)
  } else if (!(slot in greeterManifest)) {
    add('todo', 'GIF artista', `"${slot}" non è ancora ottimizzata (pesa il doppio): lancia npm run greeters:optimize`)
  }
}

/* ---------- Contatti ---------- */
const active = contactChannels.filter((c) => c.value.trim() !== '')
if (active.length === 0) {
  add('todo', 'Contatti', 'Nessun canale configurato: il pulsante "Raccontami la tua idea" non porta da nessuna parte. Compila src/data/contacts.ts.')
} else if (primaryChannel && !active.some((c) => c.kind === primaryChannel)) {
  add('error', 'Contatti', `primaryChannel è "${primaryChannel}" ma quel canale non è compilato.`)
}

/* ---------- URL del sito ---------- */
const envText = ['.env.local', '.env'].map((f) => join(root, f)).filter(existsSync).map((f) => readFileSync(f, 'utf8')).join('\n')
const siteUrl = process.env.VITE_SITE_URL ?? /^VITE_SITE_URL=(.*)$/m.exec(envText)?.[1]?.trim() ?? ''
if (!siteUrl || /example\.com/.test(siteUrl)) {
  add('todo', 'SEO', 'VITE_SITE_URL è ancora un esempio: imposta il dominio reale (canonical, sitemap, Open Graph).')
}
if (!existsSync(join(root, 'public/og-image.png'))) add('error', 'SEO', 'manca public/og-image.png (anteprima per i social).')

/* ---------- Rapporto ---------- */
const icon = { error: '✖', todo: '○', info: '·' } as const
const label = { error: 'ERRORI', todo: 'DA SISTEMARE', info: 'NOTE' } as const
console.log('\nArt with a Soul — controllo contenuti\n')
for (const level of ['error', 'todo', 'info'] as Level[]) {
  const items = found.filter((f) => f.level === level)
  if (!items.length) continue
  console.log(`${label[level]} (${items.length})`)
  let last = ''
  for (const it of items) {
    if (it.area !== last) console.log(`  ${it.area}`)
    last = it.area
    console.log(`    ${icon[level]} ${it.msg}`)
  }
  console.log('')
}
const errors = found.filter((f) => f.level === 'error').length
const todos = found.filter((f) => f.level === 'todo').length
console.log(errors + todos === 0 ? 'Tutto a posto: nessun segnaposto rimasto.' : `${errors} errori, ${todos} cose da sistemare.`)
process.exit(errors > 0 || (strict && todos > 0) ? 1 : 0)
