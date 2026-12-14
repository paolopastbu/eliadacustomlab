/**
 * Testi delle sezioni. Titoli in inglese, testi descrittivi in italiano,
 * prima persona singolare. I testi di About, Behind the scenes e Contatti
 * sono quelli forniti nel brief.
 */
export const copy = {
  about: {
    id: 'about',
    title: 'Behind the brushes.',
    paragraphs: [
      'Mi piace partire da una scarpa bianca e immaginare tutto quello che potrebbe diventare.',
      'Tra schizzi, colori e pennelli, trasformo le tue idee in sneakers personalizzate, dipingendo a mano ogni dettaglio.',
      'Ogni paio richiede tempo, pazienza e un pizzico di fantasia. Ed è proprio questa la parte che amo di più.',
    ],
    /** Fotografie: ⚠️ placeholder, sostituire con foto reali dell'artista al lavoro. */
    photo: {
      src: '/images/artist/artist-at-work.svg',
      alt: "L'artista mentre dipinge una sneaker",
      placeholder: true,
      note: 'Hand-painted',
    },
    photoSecondary: {
      src: '/images/artist/artist-brushes.svg',
      alt: 'Pennelli e colori sul tavolo di lavoro',
      placeholder: true,
      caption: 'Pennelli e colori',
    },
  },

  process: {
    id: 'process',
    title: 'Made by hand.',
    subtitle: 'Una pennellata alla volta.',
  },

  works: {
    id: 'works',
    /** Titolo accessibile (visivamente nascosto) che introduce le tre creazioni. */
    srTitle: 'Selected works',
    ideaLabel: 'THE IDEA',
    handworkLabel: 'THE HANDWORK',
  },

  archive: {
    id: 'archive',
    title: 'The custom archive.',
    subtitle: "Un po' di colore, un po' di me.",
    /** Piccola tessera-appunto nella composizione (non è una foto). */
    note: 'One brushstroke at a time.',
  },

  scenes: {
    id: 'scenes',
    title: 'Before the last brushstroke.',
    paragraphs: [
      'Quello che vedi è il risultato finale.',
      'Prima ci sono schizzi, prove di colore, dettagli da sistemare e qualche macchia di vernice.',
      'È la parte che preferisco: vedere una scarpa prendere forma, poco alla volta.',
    ],
  },

  contact: {
    id: 'contact',
    title: "Let's create something.",
    paragraphs: [
      'Hai in mente un personaggio, un disegno, dei colori o semplicemente qualcosa che ti piace?',
      'Raccontami la tua idea. Vediamo cosa possiamo creare insieme.',
    ],
    cta: 'Raccontami la tua idea',
    /** Foto della colonna destra. ⚠️ placeholder: sostituire con una sneaker reale o un collage. */
    photo: {
      src: '/images/hero/contact-sneaker.svg',
      alt: 'Una sneaker dipinta a mano',
      placeholder: true,
    },
    photoSecondary: {
      src: '/images/hero/contact-detail.svg',
      alt: 'Dettaglio di una sneaker dipinta a mano',
      placeholder: true,
    },
  },
} as const
