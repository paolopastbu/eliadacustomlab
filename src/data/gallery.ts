/**
 * "The custom archive" — configurazione centralizzata della galleria.
 *
 * Per aggiungere una foto: copia il file in public/images/gallery/ e aggiungi
 * un oggetto qui sotto (nessun componente da toccare). Per cambiare la
 * composizione agisci su `size`, `frame`, `tape`, `rotate`, `note`.
 *
 * ⚠️ Le 9 immagini attuali sono SEGNAPOSTO (placeholder: true): vanno
 * sostituite con le foto reali delle creazioni.
 */
export type GalleryCategory = 'complete' | 'details' | 'wip' | 'lifestyle'

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'complete', label: 'Creazioni complete' },
  { id: 'details', label: 'Dettagli' },
  { id: 'wip', label: 'Work in progress' },
  { id: 'lifestyle', label: 'Lifestyle' },
]

/**
 * Varianti dimensionali (in colonne × "mezze righe" della griglia a 6 colonne):
 *  feature 3×8 · wide 3×4 · square 2×4 · tall 2×6 · strip 2×2 · small 1×2
 * (i valori esatti, anche per mobile, sono in styles/index.css → .archive-grid)
 */
export type GallerySize = 'feature' | 'wide' | 'square' | 'tall' | 'strip' | 'small'

export interface GalleryPhoto {
  type: 'photo'
  id: string
  src: string
  alt: string
  title?: string
  description?: string
  category: GalleryCategory
  /** id del progetto collegato (vedi projects.ts), facoltativo */
  project?: string
  /** ordine di visualizzazione (crescente) */
  order: number
  size: GallerySize
  /** cornice: stampa bianca, polaroid con didascalia, oppure senza cornice */
  frame?: 'print' | 'polaroid' | 'bare'
  tape?: 'top' | 'corner' | 'none'
  /** rotazione in gradi (piccola: -3…3) */
  rotate?: number
  /** appunto manoscritto accanto alla foto */
  note?: string
  placeholder?: boolean
}

/** Tessera-appunto: occupa uno spazio della composizione, non è una foto. */
export interface GalleryNote {
  type: 'note'
  id: string
  order: number
  text: string
  rotate?: number
}

export type GalleryEntry = GalleryPhoto | GalleryNote

export const galleryConfig = {
  /** Mostra i filtri per categoria (utili con 15+ foto). */
  showFilters: false,
}

const ph = (n: number) => `/images/gallery/gallery-${String(n).padStart(2, '0')}.svg`

export const gallery: GalleryEntry[] = [
  {
    type: 'photo', id: 'g01', src: ph(1), order: 1, size: 'feature', category: 'complete', project: 'custom-01',
    alt: 'Creazione completa — foto da sostituire', frame: 'print', tape: 'top', rotate: -1, placeholder: true,
  },
  {
    type: 'photo', id: 'g02', src: ph(2), order: 2, size: 'wide', category: 'lifestyle',
    alt: 'Sneaker indossate — foto da sostituire', frame: 'polaroid', tape: 'corner', rotate: 1.2, placeholder: true,
    note: 'Hand-painted',
  },
  {
    type: 'photo', id: 'g03', src: ph(3), order: 3, size: 'square', category: 'wip', project: 'custom-02',
    alt: 'Sneaker in lavorazione — foto da sostituire', frame: 'print', tape: 'none', rotate: -1.6, placeholder: true,
  },
  {
    type: 'photo', id: 'g04', src: ph(4), order: 4, size: 'small', category: 'details',
    alt: 'Dettaglio della pittura — foto da sostituire', frame: 'print', tape: 'none', rotate: 2, placeholder: true,
  },
  {
    type: 'photo', id: 'g05', src: ph(5), order: 5, size: 'small', category: 'details',
    alt: 'Dettaglio dei colori — foto da sostituire', frame: 'bare', tape: 'corner', rotate: -1.6, placeholder: true,
  },
  {
    type: 'photo', id: 'g06', src: ph(6), order: 6, size: 'tall', category: 'complete', project: 'custom-03',
    alt: 'Creazione completa — foto da sostituire', frame: 'polaroid', tape: 'top', rotate: 1.4, placeholder: true,
  },
  {
    type: 'photo', id: 'g07', src: ph(7), order: 7, size: 'wide', category: 'wip',
    alt: 'Tavolo di lavoro con colori e pennelli — foto da sostituire', frame: 'print', tape: 'corner', rotate: -1.1, placeholder: true,
    note: 'Work in progress',
  },
  { type: 'note', id: 'n01', order: 8, text: 'One brushstroke at a time.', rotate: 3 },
  {
    type: 'photo', id: 'g08', src: ph(8), order: 9, size: 'strip', category: 'details', project: 'custom-02',
    alt: 'Dettaglio di una creazione — foto da sostituire', frame: 'bare', tape: 'none', rotate: -1.4, placeholder: true,
  },
  {
    type: 'photo', id: 'g09', src: ph(9), order: 10, size: 'strip', category: 'lifestyle',
    alt: 'Foto lifestyle — foto da sostituire', frame: 'print', tape: 'top', rotate: 1.6, placeholder: true,
  },
]
