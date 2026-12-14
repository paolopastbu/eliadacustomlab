interface Props {
  /** grana fine (carta stampata) o grossa (fotocopia/serigrafia). `null` = fondo piatto */
  grain?: 'fine' | 'coarse' | null
  /** 0–1: intensità della grana */
  grainStrength?: number
  /** 0–1: macchie tonali ampie (inchiostro non uniforme) */
  mottle?: number
  /** 0–1: fibre di carta */
  fibers?: number
  /** 0–1: puntinatura da retino serigrafico */
  halftone?: number
  /** righe e quadretti da quaderno */
  notebook?: boolean
}

/**
 * Texture della sezione, a strati. Ogni sezione combina valori diversi,
 * così fondi piatti e fondi granulosi si alternano come nel riferimento.
 * Da mettere come primo figlio di una `.section` (position: relative; isolation: isolate).
 */
export function PaperTexture({ grain = 'fine', grainStrength = 0.5, mottle = 0, fibers = 0, halftone = 0, notebook = false }: Props) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {mottle > 0 && <div className="tex tex--mottle" style={{ opacity: mottle }} />}
      {fibers > 0 && <div className="tex tex--fibers" style={{ opacity: fibers }} />}
      {grain && <div className={`tex tex--grain-${grain}`} style={{ opacity: grainStrength }} />}
      {halftone > 0 && <div className="tex tex--halftone" style={{ opacity: halftone }} />}
      {notebook && <div className="tex tex--notebook" />}
    </div>
  )
}
