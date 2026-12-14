import imageManifest from '../data/images.manifest.json'

/** Percorso pubblico di un asset, rispettando la base di pubblicazione (VITE_BASE). */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL
  return base + path.replace(/^\//, '')
}

interface ManifestEntry {
  width: number
  height: number
  variants: { width: number; webp: string; avif?: string }[]
  fallback: string
}

const manifest = imageManifest as Record<string, ManifestEntry>

/**
 * Se `npm run images:optimize` ha generato le versioni responsive di questa
 * immagine le restituisce, altrimenti usa il file originale così com'è.
 */
export function responsiveSources(src: string) {
  const entry = manifest[src]
  if (!entry) return null
  const set = (key: 'webp' | 'avif') =>
    entry.variants
      .filter((v) => v[key])
      .map((v) => `${asset(v[key] as string)} ${v.width}w`)
      .join(', ')
  return {
    width: entry.width,
    height: entry.height,
    fallback: asset(entry.fallback),
    webp: set('webp'),
    avif: set('avif'),
  }
}
