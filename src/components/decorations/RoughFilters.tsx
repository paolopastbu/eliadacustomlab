/**
 * Filtri SVG condivisi (definiti una sola volta nella pagina).
 * Danno ai tratti l'imperfezione del pennarello, della pennellata a secco
 * e della matita senza usare immagini raster.
 */
export function RoughFilters() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        {/* pennarello: bordo leggermente sbavato */}
        <filter id="awas-rough" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* pennellata a secco: setole che lasciano scoperto il fondo */}
        <filter id="awas-dry" x="-6%" y="-14%" width="112%" height="128%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.5" numOctaves="2" seed="5" result="streak" />
          <feColorMatrix
            in="streak"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5.5 0 0 0 -1.7"
            result="mask"
          />
          <feComposite in="SourceGraphic" in2="mask" operator="in" result="dry" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="edge" />
          <feDisplacementMap in="dry" in2="edge" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* matita: grana della grafite */}
        <filter id="awas-pencil" x="-4%" y="-20%" width="108%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="12" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -0.9" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" result="grain" />
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="2" result="w" />
          <feDisplacementMap in="grain" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* nastro adesivo: fibre appena percettibili */}
        <filter id="awas-tape" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves="2" seed="21" result="f" />
          <feColorMatrix in="f" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.55" result="fibers" />
          <feComposite in="fibers" in2="SourceGraphic" operator="in" result="fin" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="fin" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  )
}
