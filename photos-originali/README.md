# Foto originali

Metti qui le foto vere dell'artista, nelle stesse cartelle di `public/images/`:

```
photos-originali/
├─ artist/      foto dell'artista e dei pennelli (sezione About)
├─ projects/    i tre progetti in evidenza
├─ gallery/     l'archivio fotografico
├─ process/     le pagine di "Behind the scenes"
└─ hero/        foto della sezione contatti e, se vuoi, il ritaglio della hero
```

Poi lancia dalla cartella del progetto:

```bash
npm run images:optimize
```

Lo script crea le versioni leggere (AVIF/WebP, più JPG di riserva) in `public/images/_opt/`.
**La cartella `photos-originali` non viene pubblicata**: gli originali pesanti restano fuori dal sito.

Nei file di `src/data/` indica il percorso senza `photos-originali`, ad esempio
`/images/gallery/gallery-01.jpg`. I formati consigliati sono nel README principale.
Gli SVG segnaposto in `public/images/` vengono ignorati dallo script.
