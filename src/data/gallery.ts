/**
 * "The custom archive" — la galleria, divisa in 4 sottosezioni (di norma 3 foto ciascuna;
 * Characters, Bambini e Cartoon ne hanno 4).
 *
 * OGNI SOTTOSEZIONE HA LA SUA CARTELLA:
 *
 *   public/images/gallery/characters/      characters-01 … 03
 *   public/images/gallery/abbigliamento/   abbigliamento-01 … 03
 *   public/images/gallery/bambini/         bambini-01 … 04
 *   public/images/gallery/cartoon/         cartoon-01 … 03
 *
 * (gli originali pesanti vanno in photos-originali/gallery/<stessa cartella>/ e si
 * ottimizzano con `npm run images:optimize`: vedi il README)
 *
 * Per sostituire un segnaposto: salva la foto nella cartella della sottosezione e,
 * qui sotto, cambia l'estensione di `file` (es. 'characters-01.svg' → 'characters-01.jpg').
 * Il resto (percorso, cartella, marcatura "segnaposto") è automatico. Ricordati di
 * riscrivere anche `alt` (la descrizione della foto per chi non la vede) e di scrivere
 * `title`, il nome del soggetto, che compare sotto la foto.
 *
 * La forma delle foto dipende dal `layout` della sottosezione (vedi `layoutSlots`): gli altri
 * layout sono pensati per esattamente 3 foto, `row` ne accetta 3 o 4.
 */
export type GalleryCategory = 'characters' | 'abbigliamento' | 'bambini' | 'cartoon'

/**
 * Come si dispongono le 3 foto di una sottosezione (su desktop; su telefono la prima
 * occupa tutta la larghezza e le altre due stanno affiancate).
 *  - feature-left  : una foto grande a sinistra e due più piccole impilate a destra
 *  - feature-right : come sopra, specchiato
 *  - trio-tall     : tre foto verticali affiancate
 *  - trio-square   : tre foto quadrate affiancate
 *  - row           : 3 o 4 foto alla stessa altezza, ognuna con le sue proporzioni, SENZA ritaglio
 *                    (con 4 foto: due righe da due)
 *                    (serve `npm run images:optimize`, che registra le proporzioni di ogni foto).
 *                    È il layout giusto quando le tre foto hanno formati diversi.
 */
export type GalleryLayout = 'feature-left' | 'feature-right' | 'trio-tall' | 'trio-square' | 'row'

/**
 * Forme delle foto, in colonne × "mezze righe" della griglia a 6 colonne:
 *  feature 3×8 (verticale 3:4) · wide 3×4 (orizzontale 3:2) · square 2×4 (1:1) · tall 2×6 (verticale 2:3)
 * Le foto vengono ritagliate al centro per riempire la forma; nella lightbox si vedono intere.
 * `row` non ha una forma fissa: prende le proporzioni della foto (nessun ritaglio).
 */
export type GallerySize = 'feature' | 'wide' | 'square' | 'tall' | 'row'

/** Forma di ognuna delle 3 foto (nell'ordine in cui sono scritte) per ogni layout. */
export const layoutSlots: Record<GalleryLayout, [GallerySize, GallerySize, GallerySize]> = {
  'feature-left': ['feature', 'wide', 'wide'],
  'feature-right': ['feature', 'wide', 'wide'],
  'trio-tall': ['tall', 'tall', 'tall'],
  'trio-square': ['square', 'square', 'square'],
  row: ['row', 'row', 'row'], // con `row` le foto possono essere 3 o 4
}

/** Quello che scrivi tu per ogni foto. */
interface PhotoInput {
  id: string
  /** nome del file dentro la cartella della sottosezione */
  file: string
  /** descrizione per chi non vede la foto (screen reader) */
  alt: string
  /** nome del soggetto: compare sempre sotto la foto e nell'ingrandimento (se manca, si legge il nome della sottosezione) */
  title?: string
  description?: string
  /** id del progetto collegato (vedi projects.ts), facoltativo */
  project?: string
  /** cornice: stampa bianca, polaroid con didascalia, oppure senza cornice */
  frame?: 'print' | 'polaroid' | 'bare'
  tape?: 'top' | 'corner' | 'none'
  /** rotazione in gradi (piccola: -3…3) */
  rotate?: number
  /** di norma si capisce da solo: è vero finché il file è un .svg */
  placeholder?: boolean
}

/** La foto come la usa il sito (con percorso, forma e sottosezione già calcolati). */
export interface GalleryPhoto extends Omit<PhotoInput, 'file'> {
  src: string
  category: GalleryCategory
  size: GallerySize
  placeholder: boolean
}

export interface GalleryGroup {
  id: GalleryCategory
  label: string
  layout: GalleryLayout
  /** colore della pennellata sotto il titolo (il fondo della sezione è rosa) */
  tone: 'yellow' | 'lime' | 'white' | 'cream'
  photos: GalleryPhoto[]
}

function group(
  id: GalleryCategory,
  label: string,
  layout: GalleryLayout,
  tone: GalleryGroup['tone'],
  photos: PhotoInput[],
): GalleryGroup {
  return {
    id,
    label,
    layout,
    tone,
    photos: photos.map(({ file, ...p }, i) => ({
      ...p,
      src: `/images/gallery/${id}/${file}`,
      category: id,
      size: layout === 'row' ? 'row' : layoutSlots[layout][i],
      placeholder: p.placeholder ?? /\.svg$/i.test(file),
    })),
  }
}

export const galleryGroups: GalleryGroup[] = [
  group('characters', 'Characters', 'row', 'yellow', [
    { id: 'characters-01', file: 'characters-01.jpeg', title: 'Joker', alt: 'Due sneaker bianche dipinte a mano con il volto del Joker e la scritta «Why so serious?»', frame: 'print', tape: 'top', rotate: -1.2 },
    { id: 'characters-02', file: 'characters-02.jpeg', title: 'Rick and Morty', alt: 'Due sneaker bianche dipinte a mano con la scritta «Rick and Morty» e il personaggio Pickle Rick', frame: 'print', tape: 'corner', rotate: 1.2 },
    { id: 'characters-03', file: 'characters-03.jpeg', title: 'The Simpsons', alt: 'Due sneaker azzurre dipinte a mano con i Simpson su un divano tra le nuvole e ciambelle rosa', frame: 'print', tape: 'top', rotate: -0.9 },
    { id: 'characters-04', file: 'characters-04.jpeg', title: 'Super Mario', alt: 'Due sneaker bianche e verdi dipinte a mano con Mario che regge un fungo, stelle gialle e Yoshi', frame: 'print', tape: 'corner', rotate: 1.1 },
  ]),
  group('abbigliamento', 'Abbigliamento', 'row', 'lime', [
    { id: 'abbigliamento-01', file: 'abbigliamento-01.jpeg', title: 'Spider-Man', alt: 'Jeans corti dipinti a mano, con la maschera di Spider-Man e il simbolo del ragno sulle tasche posteriori', frame: 'print', tape: 'top', rotate: 1.2 },
    { id: 'abbigliamento-02', file: 'abbigliamento-02.jpeg', title: 'Beauty and the Beast', alt: 'Salopetta di jeans per bambini dipinta a mano con la Bella e la Bestia', frame: 'print', tape: 'corner', rotate: -1.3 },
    { id: 'abbigliamento-03', file: 'abbigliamento-03.jpeg', title: 'Spider-Man × Venom', alt: 'Giacca di jeans dipinta a mano sul retro con Spider-Man e Venom', frame: 'print', tape: 'top', rotate: 0.9 },
  ]),
  group('bambini', 'Bambini', 'row', 'white', [
    { id: 'bambini-01', file: 'bambini-01.jpeg', title: 'Winnie the Pooh', alt: 'Sneaker bianche da bambino dipinte a mano con Winnie the Pooh, il miele che cola, un\'ape e Tigro', frame: 'print', tape: 'top', rotate: -1.3 },
    { id: 'bambini-02', file: 'bambini-02.jpeg', title: 'Spider-Man', alt: 'Sneaker da bambino dipinte a mano di rosso e blu, con la maschera e la ragnatela di Spider-Man', frame: 'print', tape: 'corner', rotate: 1.2 },
    { id: 'bambini-03', file: 'bambini-03.jpeg', title: 'Toy Story', alt: 'Sneaker da bambino dipinte a mano, una come Buzz Lightyear verde e viola e una come Woody giallo, blu e a macchie da mucca', frame: 'print', tape: 'top', rotate: 0.9 },
    { id: 'bambini-04', file: 'bambini-04.jpeg', alt: 'Sneaker da bambino dipinte a mano in due tonalità di verde e bianco', frame: 'print', tape: 'corner', rotate: -1.0 },
  ]),
  group('cartoon', 'Cartoon', 'row', 'cream', [
    { id: 'cartoon-01', file: 'cartoon-01.jpeg', alt: 'Sneaker basse dipinte a mano in stile cartoon, con contorni neri e pannelli turchese, rosa, giallo, viola e verde', frame: 'print', tape: 'corner', rotate: 1.2 },
    { id: 'cartoon-02', file: 'cartoon-02.jpeg', alt: 'Sneaker bianche dipinte a mano in stile cartoon, con contorni neri e il logo laterale verde lime', frame: 'print', tape: 'top', rotate: -1.1 },
    { id: 'cartoon-03', file: 'cartoon-03.jpeg', alt: 'Sneaker basse gialle e viola dipinte a mano in stile cartoon, con contorni neri', frame: 'print', tape: 'top', rotate: 1.0 },
    { id: 'cartoon-04', file: 'cartoon-04.jpeg', alt: 'Sneaker dipinte a mano in stile cartoon, con pannelli corallo, malva, azzurro e bianco e contorni neri', frame: 'print', tape: 'corner', rotate: -1.3 },
  ]),
]

/** Tutte le foto, in ordine (serve ai controlli e alla lightbox). */
export const gallery: GalleryPhoto[] = galleryGroups.flatMap((g) => g.photos)

export const galleryLabel = (id: GalleryCategory) => galleryGroups.find((g) => g.id === id)?.label ?? ''
