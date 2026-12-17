# Foto originali

Metti qui le foto vere dell'artista, nelle stesse cartelle di `public/images/`:

```
photos-originali/
├─ artist/      foto dell'artista e dei pennelli (sezione About)
├─ projects/    la custom in evidenza
├─ gallery/     l'archivio fotografico, una cartella per sottosezione:
│  ├─ characters/
│  ├─ abbigliamento/
│  ├─ bambini/
│  └─ cartoon/        (3 o 4 foto ciascuna)
├─ process/     le foto di "Behind the scenes" (lavoro a metà e risultato finale)
└─ hero/        foto della sezione contatti e, se vuoi, il ritaglio della hero
```

Poi lancia dalla cartella del progetto:

```bash
npm run images:optimize
```

Lo script crea le versioni leggere (AVIF/WebP, più JPG di riserva) in `public/images/_opt/`.
**La cartella `photos-originali` non viene pubblicata**: gli originali pesanti restano fuori dal sito.

Nei file di `src/data/` indica il percorso senza `photos-originali`, ad esempio
`/images/gallery/characters/characters-01.jpg`. Per l'archivio basta cambiare l'estensione in
`src/data/gallery.ts` (`file: 'characters-01.svg'` → `'characters-01.jpg'`). I formati consigliati sono nel README principale.
Gli SVG segnaposto in `public/images/` vengono ignorati dallo script.
