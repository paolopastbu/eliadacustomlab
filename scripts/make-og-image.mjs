/**
 * Genera public/og-image.png (1200×630), l'anteprima mostrata quando il sito
 * viene condiviso sui social. È uno screenshot della hero.
 *
 *   1. avvia il sito:         npm run dev      (oppure npm run preview)
 *   2. in un altro terminale: npm i -D playwright-core && npx playwright-core install chromium
 *                             node scripts/make-og-image.mjs [url]
 *
 * Quando avrai una foto vera della sneaker, conviene sostituire questa
 * immagine con una composizione 1200×630 che la includa.
 *
 * Variabili facoltative: CHROMIUM_PATH (browser da usare).
 */
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
let chromium
try {
  ;({ chromium } = require('playwright-core'))
} catch {
  console.error('Manca playwright-core: npm i -D playwright-core && npx playwright-core install chromium')
  process.exit(1)
}

const url = process.argv[2] ?? 'http://127.0.0.1:5173/'
const out = resolve(import.meta.dirname, '../public/og-image.png')

// pagina a 1440×756 (stesso rapporto 1200×630), ridotta all'83%: così nell'anteprima
// entra tutta la composizione della hero, compresi sottotitolo e fiori.
const VIEW = { width: 1440, height: 756 }
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] })
const page = await (await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1200 / VIEW.width })).newPage()
await page.goto(url, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(2600) // il cerchio attorno a "A soul." finisce di disegnarsi
const shot = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, ...VIEW } })
await browser.close()
// palette a 256 colori: stessa resa, file molto più leggero (le anteprime social hanno limiti di peso)
await sharp(shot).resize(1200, 630).png({ palette: true, quality: 82, effort: 8, dither: 0.6 }).toFile(out)
console.log('creato', out)
