# Art with a Soul — sito vetrina

Single page per un'artista indipendente che dipinge a mano sneakers custom.
Look da taccuino analogico: carta, nastro adesivo, polaroid, pennellate e appunti
a matita. Titoli in inglese, testi in italiano, prima persona singolare.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · SVG disegnati a mano (generati da codice).
Nessun backend, nessun e-commerce: l'output è una cartella statica (`dist/`) da mettere su qualsiasi hosting.

> ⚠️ **Il sito è completo ma usa ancora segnaposto** per foto, testi dei progetti e contatti.
> Vedi [Da sostituire e da confermare](#-da-sostituire-e-da-confermare) e lancia `npm run check:content`.

---

## Indice

1. [Avvio rapido](#avvio-rapido)
2. [Comandi](#comandi)
3. [Struttura del progetto](#struttura-del-progetto)
4. [Aggiornare testi e contenuti](#aggiornare-testi-e-contenuti)
5. [Aggiungere le foto](#aggiungere-le-foto)
6. [Le GIF dell'artista](#le-gif-dellartista-una-per-sezione)
7. [Configurare i contatti](#configurare-i-contatti)
8. [Pubblicare il sito](#pubblicare-il-sito)
9. [Design: colori, font, texture, decorazioni](#design)
10. [Accessibilità, movimento, performance](#accessibilità-movimento-performance)
11. [Da sostituire e da confermare](#-da-sostituire-e-da-confermare)
12. [Verifiche eseguite](#verifiche-eseguite)

---

## Avvio rapido

Serve Node.js 20.19 o superiore (oppure 22.12+).

```bash
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build        # controlla i tipi e genera la cartella dist/
npm run preview      # serve dist/ in locale per provarla
```

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | server di sviluppo con aggiornamento immediato |
| `npm run build` | controllo TypeScript + build di produzione in `dist/` |
| `npm run preview` | anteprima locale della build |
| `npm run typecheck` | solo controllo dei tipi |
| `npm run images:optimize` | crea le versioni AVIF/WebP responsive delle foto in `photos-originali/` |
| `npm run greeters:optimize` | converte le GIF dell'artista in WebP animati leggeri + un fotogramma fermo (per chi ha "riduci movimento") |
| `npm run check:content` | elenca segnaposto, foto mancanti e informazioni da confermare |
| `npm run check:publish` | come sopra, ma esce con errore se resta qualcosa (utile in CI prima di pubblicare) |

Script di servizio (si lanciano a mano, non servono per l'uso normale):
`scripts/make-placeholders.ts` (rigenera i segnaposto), `scripts/make-brand-assets.ts` (favicon e icona),
`scripts/make-og-image.mjs` (immagine per i social, vedi [SEO](#seo-e-condivisione-sui-social)).

## Struttura del progetto

```
(radice del progetto)
├─ index.html · package.json · vite.config.ts · tsconfig.json
├─ clone-canva/             ← il clone statico del vecchio sito Canva (riferimento, non fa parte del sito)
├─ photos-originali/        ← qui metti le foto vere (non vengono pubblicate)
├─ public/
│  ├─ images/               ← segnaposto SVG, le GIF dell'artista (originali), versioni ottimizzate in _opt/ e _static/greeters/
│  ├─ textures/             ← texture carta/grana (SVG leggeri)
│  ├─ favicon.svg · apple-touch-icon.png · og-image.png
├─ scripts/                 ← strumenti: ottimizzazione foto, controllo contenuti, ecc.
├─ screenshots/             ← schermate del sito (desktop 1440, mobile 390, tablet, lightbox), solo per revisione
└─ src/
   ├─ data/                 ← ★ tutti i contenuti modificabili
   │  ├─ brand.ts           nome, hero, slogan, firma, SEO
   │  ├─ copy.ts            testi delle sezioni (About, Process, Archivio, Contatti…)
   │  ├─ process.ts         i 6 passaggi + le 2 pagine di "Behind the scenes"
   │  ├─ projects.ts        le creazioni in evidenza (per ora solo la prima custom)
   │  ├─ gallery.ts         l'archivio fotografico: 4 sottosezioni (Characters, Abbigliamento, Bambini, Cartoon), 3 o 4 foto ciascuna
   │  ├─ greeters.ts        le GIF dell'artista: quale in quale sezione, accese/spente
   │  ├─ splats.ts          le macchie di pittura sparse per la pagina (posizione, colore, forma)
   │  └─ contacts.ts        canali di contatto
   ├─ components/
   │  ├─ sections/          Header, HeroSection, AboutSection, HandmadeProcessSection,
   │  │                     FeaturedProjectSection, PhotoArchiveSection, PhotoLightbox,
   │  │                     BehindTheScenesSection, ContactSection, Footer
   │  ├─ ui/                EditorialFrame, PolaroidPhoto, Photo, Note, Reveal, Pop, WhiteNode
   │  └─ decorations/       HandDrawnCircle, HandDrawnFlower, BrushStroke, MaskingTape,
   │                        PaperTexture, SectionDivider, Scribble, HandStar, HandArrow…
   ├─ lib/handDrawn.ts      il "motore" che disegna cerchi, fiori, pennellate, scarabocchi
   └─ styles/index.css      colori, font, texture, regole dell'impaginato
```

Le decorazioni sono disegnate da codice (`src/lib/handDrawn.ts`) con un generatore a "seme":
cambiando il `seed` di un componente cambia il tratto. Per questo non c'è una cartella `public/decorations/` di file SVG.

## Aggiornare testi e contenuti

Nessun testo è scritto dentro i componenti: si modifica tutto in `src/data/`.
Salva il file e (con `npm run dev` acceso) il sito si aggiorna da solo.

| Voglio cambiare… | File |
| --- | --- |
| nome del brand, titolo hero, slogan, firma finale, titolo/descrizione SEO | `src/data/brand.ts` |
| testi di "Behind the brushes", titoli di sezione, testi dell'archivio e dei contatti | `src/data/copy.ts` |
| i sei passaggi di "Made by hand" e le note di "Before the last brushstroke" | `src/data/process.ts` |
| nome, "THE IDEA" e "THE HANDWORK" della custom in evidenza | `src/data/projects.ts` |
| foto dell'archivio (4 sottosezioni da 3), nomi dei file, cornici, didascalie | `src/data/gallery.ts` |
| macchie di pittura sparse per la pagina (quante, dove, di che colore) | `src/data/splats.ts` (quelle della prima schermata sono in `HeroSection.tsx`) |

**Progetti in evidenza** (`projects.ts`): oggi c'è **solo la prima custom** (la seconda e la terza sono state tolte). Per ogni progetto compila
`name`, `idea`, `handwork` e la foto principale (`main`); facoltative la foto di dettaglio (`detail`, la piccola polaroid sul bordo) e le
foto `wip`; con foto vere metti `placeholder: false`. Il lato della foto (`side`), il colore di fondo (`tone`) e se il fondo è granuloso
(`grain`) servono ad alternare ritmo e colore: per aggiungere un'altra custom copia il blocco e cambia `id`, `number`, `tone`, `side`
(e, se vuoi la sua GIF, aggiungi lo slot `project-2` in `greeters.ts`).

**Archivio** (`gallery.ts`): è diviso in **4 sottosezioni** — Characters, Abbigliamento, Bambini, Cartoon —
ognuna con il suo titolo e la sua cartella (vedi sotto). Di norma 3 foto; Characters, Bambini e Cartoon ne hanno 4. Per ogni sottosezione scegli il `layout`
(`feature-left`, `feature-right`, `trio-tall`, `trio-square`, `row`: come si dispongono le 3 foto) e, per ogni foto,
`title` (**il nome del soggetto: compare sempre sotto la foto** e nell'ingrandimento; se lo lasci vuoto si legge il nome della sottosezione),
`frame` (stampa, polaroid o senza cornice), `tape` (nastro), `rotate` (piccola inclinazione) e, se vuoi, `description`. Gli altri layout sono pensati per esattamente 3 foto, `row` accetta 3 o 4 (con 4: due righe da due): `check:content` segnala se i numeri non tornano.
Nell'ingrandimento le frecce scorrono le 3 foto della sottosezione.

Gli altri layout ritagliano le foto al centro per riempire la forma; **`row`** no: le tre foto stanno alla stessa altezza,
ognuna con le sue proporzioni, quindi va bene con formati misti (è quello di Characters e Abbigliamento). Legge le proporzioni dal
manifest, perciò serve aver lanciato `npm run images:optimize`. Quando metti le foto vere nelle altre sottosezioni,
se non sono dei formati consigliati sotto, imposta `layout: 'row'`.

## Aggiungere le foto

1. Metti i file (JPG, PNG o WebP, anche grandi: nessun ridimensionamento a mano) in `photos-originali/<cartella>/`,
   con le stesse cartelle di `public/images/`: `artist`, `projects`, `gallery`, `process`, `hero`.
   **L'archivio ha una cartella per ogni sottosezione:**

   ```
   photos-originali/gallery/
   ├─ characters/      characters-01 … characters-04
   ├─ abbigliamento/   abbigliamento-01 … abbigliamento-03
   ├─ bambini/         bambini-01 … bambini-04
   └─ cartoon/         cartoon-01 … cartoon-04
   ```

   (le stesse cartelle esistono in `public/images/gallery/`: puoi mettere le foto anche lì).
2. Lancia `npm run images:optimize` (**con `npm run dev` acceso lo fa da solo**, all'avvio e ogni volta che aggiungi o sostituisci una foto, e ricarica la pagina; il sito non usa i tuoi originali ma le versioni leggere create da questo comando). Per ogni foto crea versioni AVIF e WebP a 480–2000 px, un JPG di riserva
   e aggiorna `src/data/images.manifest.json`. I file generati vanno in `public/images/_opt/`.
   Rilanciarlo è sicuro: salta le foto già aggiornate e toglie quelle non più presenti.
3. Nel file di dati cambia il nome del file. Per l'archivio, in `gallery.ts`, basta cambiare l'estensione:
   `file: 'characters-01.svg'` → `file: 'characters-01.jpg'` (percorso e cartella sono automatici, e il segnaposto
   si spegne da solo). Scrivi anche un `alt` che descriva la foto. Per gli altri file di dati cambia il `src` e togli `placeholder: true`.
4. `npm run check:content` ti dice cosa è ancora segnaposto.

Il componente `Photo` usa da solo `<picture>` con AVIF → WebP → JPG, `srcset`/`sizes`, `width`/`height` (niente salti di layout)
e `loading="lazy"`. Se una foto non è passata da `images:optimize` viene usata così com'è: funziona, ma pesa di più.

**Nomi dei file:** niente spazi né accenti (le foto copiate da WhatsApp si chiamano "WhatsApp Image …": rinominale, altrimenti le versioni responsive non si caricano).

**Ritaglio:** le foto riempiono la cornice con `object-fit: cover`, quindi vengono ritagliate al centro.
Le dimensioni consigliate qui sotto evitano quasi ogni taglio; fotografa lasciando un po' d'aria attorno al soggetto.

| Dove | File | Formato consigliato |
| --- | --- | --- |
| About, foto principale | `artist/artist-at-work` | 1200×1500 (4:5) |
| About, foto piccola (polaroid, ritaglio centrale quadrato) | `artist/artist-brushes` | 1350×900 (3:2) |
| Progetto 1 (la prima custom) | `projects/custom-01-main` | circa 1100×1210 (10:11) |
| Archivio · Characters | `gallery/characters/characters-01` … `-04` | qualsiasi (layout `row`, nessun ritaglio) |
| Archivio · Abbigliamento | `gallery/abbigliamento/abbigliamento-01` … `-03` | qualsiasi (layout `row`, nessun ritaglio) |
| Archivio · Bambini | `gallery/bambini/bambini-01` … `-04` | qualsiasi (layout `row`, nessun ritaglio) |
| Archivio · Cartoon | `gallery/cartoon/cartoon-01` … `-04` | qualsiasi (layout `row`, nessun ritaglio) |
| Behind the scenes | `process/scene-01-wip`, `scene-02-final` | 864×1152 (3:4, indicare `ratio` in `process.ts` se cambia) |
| Contatti | `hero/contact-sneaker` · `contact-detail` | 1200×1200 · 900×900 |
| Hero (facoltativa) | ritaglio PNG/WebP con trasparenza | vedi `brand.hero.cutout` in `brand.ts` |

Ogni foto dell'archivio si apre ingrandita nella lightbox (tastiera, touch, ESC) e si può scorrere tra le 3 foto della sua sottosezione.

## Le GIF dell'artista (una per sezione)

In ogni sezione compare l'artista che spunta dal bordo destro, nell'angolo in basso a destra, con la sua animazione.
Sono **7 GIF** (le hai create tu), configurate in `src/data/greeters.ts`:

| Sezione | File in `public/images/` | Cosa fa |
| --- | --- | --- |
| Hero (prima schermata) | `Animated Artist Waving Sprite Grid.gif` | spunta dal bordo, saluta e rientra |
| About | `Paint-Splashed Sneaker Surprise-1.gif` | tiene una sneaker bianca, schizzi di colore intorno |
| Made by hand | `Animated Girl Reveals Shoe Doodle-5.gif` | disegna una sneaker sul taccuino e la mostra |
| Progetto 1 | `Animated Painted Sneaker Showcase-2.gif` | mostra la sneaker con gli schizzi di colore |
| Archivio | `Curious Inspection to Thumbs Up-7.gif` | osserva con la lente, poi pollice in su |
| Behind the scenes | `Painterly Artist’s Lucky Brushstroke-9.gif` | dà una pennellata e incrocia le dita |
| Contatti | `Animated Girl Presenting Smartphone-10.gif` | presenta uno smartphone |

- **Cambiare una GIF:** sostituisci il file (o cambia `src` in `greeters.ts`) e lancia `npm run greeters:optimize`.
  **Toglierne una:** `enabled: false` nel suo slot (o `greetersEnabled = false` per toglierle tutte).
- **Peso:** le GIF originali pesano ~480 KB l'una (4,7 MB in tutto). Lo script le converte in WebP animati (circa 2,2 MB in tutto, con il
  fotogramma fermo) in `public/images/_static/greeters/`, ed è quello che usa il sito. Le GIF originali **non vengono pubblicate**:
  a fine `npm run build` vengono tolte da `dist/`. Ogni GIF si carica solo quando ci si avvicina alla sua sezione (quella della hero,
  dopo il caricamento della pagina).
- **Posizione:** ogni GIF è posata sul fondo della sua sezione, a filo del bordo destro, e la sezione ha un po' di spazio in più in basso
  (classe `has-greeter`) perché non copra testi o foto. Nella hero sta sul fondo della prima schermata. Sui telefoni in orizzontale
  (schermo più basso di 30 rem) sono nascoste; non vengono stampate.
- **Accessibilità:** sono decorative (nascoste agli screen reader), non intercettano click né tocchi. Con "riduci movimento" attivo nel
  sistema operativo non parte l'animazione: al suo posto c'è un fotogramma fermo.
- **Dimensione:** circa 100 px di larghezza su telefono, 140–210 px su desktop (variabile `--greeter-w` in `src/styles/index.css`).
  Nella hero ho spostato il fiore con lo stelo per lasciarle l'angolo libero.
- **Animazione d'ingresso:** quando la sezione entra nello schermo la ragazza scivola dentro dal bordo una sola volta; poi resta ferma
  nell'angolo (le GIF si muovono da sole). Nessuna animazione continua oltre alle GIF stesse, che sono l'eccezione voluta al divieto.
- I nomi dei file contengono spazi e apostrofi: funziona, ma conviene rinominarli (es. `artist-about.gif`) e aggiornare `src` in `greeters.ts`,
  perché alcuni hosting o strumenti gestiscono male quei caratteri.
- **Non più usate** (si possono eliminare): `Red-Haired Artist’s Sneaker Transformation-6.gif` e `Right-Edge Sneaker Peek Animation-3.gif` (delle custom 2 e 3, tolte), `Cheerful Artist Peeking and Waving.gif`, `Curious Girl’s Magnifying Glass Adventure-8.gif`
  (la ragazza con la lente e il pollice, tolta da Behind the scenes) e `Woman’s Heart Sketch Reveal Animation-4.gif` (il taccuino con il cuore, tolta dal footer).
  Per rimetterne una in una sezione nuova (es. il footer) serve aggiungere uno slot in `greeters.ts` e un `<ArtistGreeter slot="…" />` nel componente.

## Configurare i contatti

Apri `src/data/contacts.ts` e compila **solo i canali che esistono davvero**; quelli lasciati vuoti non compaiono.

```ts
{ kind: 'instagram', label: 'Instagram', value: 'nomeprofilo' },          // senza @
{ kind: 'whatsapp',  label: 'WhatsApp',  value: '393331234567' },         // con prefisso, senza spazi
{ kind: 'tiktok',    label: 'TikTok',    value: 'nomeprofilo' },          // senza @
{ kind: 'email',     label: 'Email',     value: 'ciao@dominio.it' },
```

Ora sono compilati **Instagram** e **TikTok** (`eliada.customlab`); WhatsApp ed email sono vuoti e non compaiono.

In fondo alla sezione contatti ci sono **due pulsanti, Instagram e TikTok**, ognuno con il suo logo ufficiale (`src/components/ui/SocialIcon.tsx`:
glifo monocolore dalla raccolta Simple Icons, CC0; i marchi restano dei loro proprietari). Se compili anche WhatsApp o l'email, compaiono come link di testo sotto i pulsanti.

Il pulsante **"Raccontami la tua idea"** apre il canale indicato in `primaryChannel` (se lasci `''`, il primo canale compilato: ora Instagram).
Instagram, WhatsApp e TikTok si aprono in una nuova scheda, l'email apre il programma di posta.
Finché non c'è nessun contatto, il pulsante mostra ai visitatori "I miei contatti arrivano a breve." (in sviluppo mostra invece un promemoria per te).
Il pulsante **"Creiamo insieme"** nell'header scorre fluido fino alla sezione contatti.

## Pubblicare il sito

```bash
cp .env.example .env     # poi scrivi il dominio vero in VITE_SITE_URL
npm run check:publish    # facoltativo: ti dice se resta qualcosa da sistemare
npm run build            # genera dist/
```

Carica il contenuto di `dist/` su un hosting statico:

- **Netlify / Vercel / Cloudflare Pages:** collega il repository, comando di build `npm run build`, cartella di output `dist`,
  e imposta la variabile `VITE_SITE_URL` nel pannello.
- **GitHub Pages:** il sito sta in una sottocartella, quindi imposta anche `VITE_BASE=/nome-repository/`.
- **Hosting tradizionale (FTP):** carica tutto il contenuto di `dist/` nella cartella pubblica.

### SEO e condivisione sui social

- Titolo, descrizione, nome e testo alternativo dell'anteprima stanno in `brand.seo` (`src/data/brand.ts`) e vengono inseriti in `index.html` da Vite, sia in sviluppo sia al build: *Art with a Soul | Sneakers custom dipinte a mano* e la descrizione del brief.
- Al build vengono generati `sitemap.xml` e `robots.txt` con l'URL di `VITE_SITE_URL`, e inseriti i `<link rel="preload">` dei font.
- Canonical, Open Graph e Twitter Card sono già presenti. L'immagine di anteprima è `public/og-image.png` (1200×630):
  oggi è uno screenshot della hero (si rigenera con `node scripts/make-og-image.mjs`, istruzioni nell'intestazione dello script). Quando avrai una bella foto, sostituiscila con una composizione 1200×630 che la includa.
- HTML semantico (`header`, `main`, `section` con titoli, `footer`), un solo `h1`, testi alternativi su tutte le immagini.

## Design

Tutto è in `src/styles/index.css` (i token) e nei componenti.

**Colori** — campionati dagli screenshot di riferimento (sono leggermente diversi dai valori "indicativi" del brief):

| Token | Valore usato | Valore del brief |
| --- | --- | --- |
| `--color-yellow` | `#ffcf3b` | `#FFD13D` |
| `--color-pink` | `#fea7ef` | `#F8A3EC` |
| `--color-lime` | `#c4dc49` | `#C1DB49` |
| `--color-ink` | `#090909` | `#090909` |
| `--color-paper` | `#fafafa` | `#FAFAFA` |

Per usare esattamente i valori del brief basta cambiare quelle righe: il resto del sito li eredita.

**Font** (self-hosted, solo sottoinsieme latino, licenza OFL): *Instrument Sans* per il titolo hero (maiuscolo, stretto),
*Caveat Brush* per i titoli di sezione (tratto spesso e irregolare), *Covered By Your Grace* per gli appunti a matita, *Manrope* per i testi.

**Texture:** le sezioni alternano fondi piatti e granulosi con tessere SVG in `public/textures/` miscelate con `mix-blend-mode`;
l'intensità si regola per sezione (`<PaperTexture mottle={…} grainStrength={…}/>`).

**Evitato di proposito:** gradienti, glassmorphism, ombre pesanti, card tutte uguali, icone stock, foto stock, recensioni o numeri inventati.

## Accessibilità, movimento, performance

- Navigazione da tastiera ovunque, focus sempre visibile, link "Salta al contenuto".
- Lightbox con focus intrappolato, chiusura con ESC, frecce ← →, swipe su touch; il focus torna sulla miniatura aperta.
- Animazioni leggere (comparsa delle sezioni, cerchi che si disegnano, hover). **Nessun parallax, loading screen o animazione continua**, con un'unica eccezione voluta: le GIF dell'artista nell'angolo di ogni sezione (vedi sopra).
  Con "riduci movimento" attivo nel sistema operativo tutto compare subito, senza animazioni.
- Font self-hosted con preload dei tre critici, JS principale ~123 KB gzip, lightbox caricata a parte (~18 KB),
  CSS ~10 KB gzip. Spostamento di layout (CLS) misurato: 0,005.

---

## ⚠️ Da sostituire e da confermare

Questo è l'elenco di tutto ciò che **non** è definitivo. `npm run check:content` lo ricalcola in ogni momento.

### Foto segnaposto (etichettate "FOTO DA SOSTITUIRE")

Non ho usato foto di stock né immagini generate: dove mancava una foto dell'artista c'è un segnaposto riconoscibile.

- [x] **Foto vere:** archivio (Characters, Abbigliamento, Bambini, Cartoon), le due foto di About, la foto della prima custom e le due di Behind the scenes (lavoro a metà e risultato finale).
- [ ] **Contatti:** `contact-sneaker`, `contact-detail`
- [ ] *(facoltativa)* ritaglio della sneaker per la hero
- [ ] **Immagine per i social** `public/og-image.png` (ora è uno screenshot della hero)

### Testi da scrivere o confermare con l'artista

- [ ] **Nome del brand e logo:** oggi i nomi non coincidono. Il logo, il titolo hero e il titolo SEO dicono "Art with a Soul" (dal brief); il footer e `og:site_name` dicono "Eliada Custom Lab" (`brand.name`). Scegli il nome definitivo e allinea `name`, `nameLines`, `hero.titleLines` e `seo` in `src/data/brand.ts`. Il marchio nell'header (un fiore disegnato) è provvisorio.
- [ ] **Prima custom:** nome, "THE IDEA" e "THE HANDWORK" sono segnaposto ("La prima custom… (Testo da scrivere.)"). Non ho inventato nessuna storia.
- [ ] **Sei passaggi di "Made by hand":** testi del brief, volutamente generici, senza tecniche o materiali. Aggiungere dettagli (tipo di vernice, finitura…) solo se confermati.
- [ ] **Appunti a margine** ("Hand-painted" in About, "Si comincia!"…): sono quelli del brief; adattali alle foto vere.
- [ ] **Didascalie e testi alternativi** delle foto: ora dicono "foto da sostituire".

### Informazioni mancanti

- [ ] **Contatti:** nessun canale è configurato → il pulsante "Raccontami la tua idea" non porta ancora da nessuna parte.
- [ ] **URL del sito:** `VITE_SITE_URL` è un esempio (`https://www.example.com`); serve il dominio vero per canonical, sitemap e anteprime social.
- [ ] **Colori:** confermare se tenere i valori campionati o passare a quelli indicativi del brief (tabella sopra).

---

## Verifiche eseguite

- `tsc --noEmit` e `vite build` senza errori né avvisi.
- Playwright (Chromium) su dev server **e** build di produzione: nessun errore o avviso in console, nessuna richiesta fallita, nessun overflow orizzontale a 375, 390, 768, 1024, 1440, 1920 px.
- Test funzionali: apertura lightbox da tastiera e da tocco, frecce, swipe (emulato con il trascinamento del mouse), focus intrappolato, ESC, ritorno del focus, scroll sbloccato alla chiusura, scorrimento fluido al CTA, comportamento senza contatti.
- Accessibilità di base verificata: un solo `h1`, gerarchia dei titoli, nessuna immagine senza `alt`, outline del focus visibile su ogni elemento interattivo, ordine di tabulazione logico. Non è stato fatto un audit con screen reader reali.
- GIF dell'artista (9, una per sezione): ancorate all'angolo in basso a destra, a filo del bordo destro; a 1920, 1440, 1024, 390 e 375 px nessuna sovrapposizione con testi, foto o decorazioni; a 768 px due contatti minimi solo con l'area trasparente di una decorazione (Archivio, Contatti), senza coprire nulla di visibile; nessun overflow orizzontale; WebP animati caricati in tutte le sezioni; fotogramma fermo con "riduci movimento"; nessun errore in console. Le GIF originali non finiscono in `dist/`.
- Test del percorso immagini con una foto vera di prova: `<picture>` con AVIF/WebP, `srcset` corretto (480 w su mobile, 800 w su desktop), dimensioni intrinseche presenti.
- Confronto visivo con gli screenshot del sito Canva di riferimento e almeno due giri di revisione grafica per larghezza.
