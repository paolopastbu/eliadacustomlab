/**
 * Identità del brand — modifica qui nome, slogan e testi principali.
 * Nessun componente contiene testo "cablato": tutto passa da src/data.
 *
 * ⚠️ DA CONFERMARE con l'artista: i nomi usati sono tre e oggi non coincidono.
 *    - `name`      → footer (©), anteprime social (og:site_name): "Eliada Custom Lab"
 *    - `nameLines` → logo scritto a mano nell'header: "Art with a Soul" (dal brief)
 *    - `hero` e `seo.title` → "Art with a Soul" (dal brief)
 *    Se il nome definitivo è uno solo, cambia tutti questi punti.
 */
export const brand = {
  /** Nome mostrato nell'header (e nel footer/firma). */
  name: 'Eliada Custom Lab',
  /** Come si spezza su due righe nel logo scritto a mano. */
  nameLines: ['Art with', 'a Soul'] as [string, string],

  hero: {
    /** Righe del titolo. `circledLine` è l'indice della riga cerchiata a mano. */
    titleLines: ['Art with', 'A soul.'] as string[],
    circledLine: 1,
    tagline: 'Le tue idee, i miei pennelli.',
    /** Descrizione secondaria facoltativa: lascia '' per nasconderla. */
    subtitle: 'Custom sneakers, dipinte a mano.',
    /**
     * Ritaglio fotografico opzionale (sneaker scontornata, PNG/WebP con trasparenza).
     * Se impostato viene mostrato di lato come "ritaglio"; se null la hero resta tipografica.
     * Esempio: { src: '/images/hero/sneaker-cutout.webp', alt: '…' }
     */
    cutout: null as null | { src: string; alt: string },
  },

  headerCta: 'Creiamo insieme',
  signature: 'Con amore, colore e qualche macchia di vernice.',

  /** Metadati SEO (iniettati in index.html al build / dev). */
  seo: {
    title: 'Art with a Soul | Sneakers custom dipinte a mano',
    description:
      'Sneakers personalizzate artigianalmente. Scopri le mie creazioni, il processo creativo e raccontami la tua prossima idea.',
    ogImageAlt: 'Art with a Soul. Le tue idee, i miei pennelli.',
    locale: 'it_IT',
  },
} as const
