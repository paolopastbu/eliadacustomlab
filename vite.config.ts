import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { spawn } from 'node:child_process'
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { brand } from './src/data/brand.ts'
import { greeters, greetersEnabled } from './src/data/greeters.ts'
import greeterManifest from './src/data/greeters.manifest.json' with { type: 'json' }

/** Rende sicuro un testo da inserire in un attributo o nel corpo dell'HTML. */
const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Plugin SEO/performance (solo build-time, nessuna dipendenza extra):
 *  - sostituisce %SITE_URL% in index.html (canonical, Open Graph)
 *  - inserisce titolo, descrizione e nome presi da src/data/brand.ts (unica fonte)
 *  - emette sitemap.xml e robots.txt con l'URL configurato in VITE_SITE_URL
 *  - aggiunge i <link rel="preload"> dei font critici (nomi con hash inclusi)
 */
function seoPlugin(siteUrl: string): Plugin {
  const clean = siteUrl.replace(/\/+$/, '')
  return {
    name: 'awas-seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        let out = html
          .replaceAll('%SITE_URL%', clean)
          .replaceAll('%SEO_TITLE%', esc(brand.seo.title))
          .replaceAll('%SEO_DESCRIPTION%', esc(brand.seo.description))
          .replaceAll('%SEO_OG_ALT%', esc(brand.seo.ogImageAlt))
          .replaceAll('%SEO_LOCALE%', esc(brand.seo.locale))
          .replaceAll('%BRAND_NAME%', esc(brand.name))
        if (ctx.bundle) {
          const fonts = Object.keys(ctx.bundle).filter(
            (f) =>
              f.endsWith('.woff2') &&
              /(caveat-brush-latin-400|instrument-sans-latin-wght-normal|manrope-latin-wght-normal)/.test(f),
          )
          const tags = fonts
            .map(
              (f) =>
                `<link rel="preload" href="%BASE%${f}" as="font" type="font/woff2" crossorigin />`,
            )
            .join('\n    ')
          out = out.replace('</head>', `    ${tags}\n  </head>`)
        }
        return out
      },
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${clean}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${clean}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || 'https://www.example.com'
  const base = env.VITE_BASE || '/'
  return {
    base,
    plugins: [react(), tailwindcss(), seoPlugin(siteUrl), baseTokens(base), pruneGifs(), autoOptimizeImages()],
    build: { target: 'es2022', sourcemap: false, cssCodeSplit: false },
  }
})

/**
 * Solo con `npm run dev`: ottimizza le foto all'avvio e ogni volta che ne aggiungi o sostituisci una
 * (in `photos-originali/` o in `public/images/`), poi ricarica la pagina. È lo stesso lavoro di
 * `npm run images:optimize`: così non serve ricordarsi di lanciarlo a mano.
 */
function autoOptimizeImages(): Plugin {
  const root = process.cwd()
  const isPhoto = (f: string) =>
    /\.(jpe?g|png|webp|tiff?|avif)$/i.test(f) && !/[\\/](_opt|_static|node_modules)[\\/]/.test(f)
  return {
    name: 'awas-auto-optimize-images',
    apply: 'serve',
    configureServer(server) {
      let timer: ReturnType<typeof setTimeout> | undefined
      let running = false
      let again = false
      const run = (reload: boolean) => {
        if (running) {
          again = true
          return
        }
        running = true
        const child = spawn(process.execPath, ['scripts/optimize-images.mjs'], { cwd: root, stdio: 'inherit' })
        child.on('close', () => {
          running = false
          if (reload) server.ws.send({ type: 'full-reload' })
          if (again) {
            again = false
            run(true)
          }
        })
      }
      run(false)
      server.watcher.add([join(root, 'photos-originali'), join(root, 'public/images')])
      server.watcher.on('all', (_event, file) => {
        if (!isPhoto(file)) return
        clearTimeout(timer)
        timer = setTimeout(() => run(true), 700)
      })
    },
  }
}

/** Sostituisce %BASE% (usato nei preload) con la base di pubblicazione. */
function baseTokens(base: string): Plugin {
  return {
    name: 'awas-base-token',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replaceAll('%BASE%', base.endsWith('/') ? base : base + '/'),
    },
  }
}

/**
 * Le GIF originali (~480 KB l'una) stanno in public/images/ e Vite le copia in dist/.
 * Il sito usa però le versioni WebP (public/images/_static/greeters/): a fine build
 * tolgo da dist/ ogni GIF che non serve davvero, cioè tutte tranne quelle di uno slot
 * attivo che non ha ancora il suo WebP (in quel caso il sito ripiega sulla GIF).
 */
function pruneGifs(): Plugin {
  let outDir = ''
  return {
    name: 'awas-prune-gifs',
    apply: 'build',
    configResolved(cfg) {
      outDir = resolve(cfg.root, cfg.build.outDir)
    },
    closeBundle() {
      const dir = join(outDir, 'images')
      if (!existsSync(dir)) return
      const needed = new Set<string>()
      if (greetersEnabled) {
        for (const [slot, g] of Object.entries(greeters)) {
          if (g.enabled === false) continue
          if (!(slot in greeterManifest)) needed.add(decodeURIComponent(g.src).split('/').pop() ?? '')
        }
      }
      for (const f of readdirSync(dir)) {
        if (f.toLowerCase().endsWith('.gif') && !needed.has(f)) rmSync(join(dir, f))
      }
    },
  }
}
