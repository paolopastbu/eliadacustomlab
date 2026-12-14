/** Spirale di quaderno disegnata a penna: anelli neri che bucano il bordo superiore della pagina. */
export function SpiralBinding({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="100%" height="34" style={{ overflow: 'visible' }}>
      <defs>
        <pattern id="awas-rings" x="0" y="0" width="46" height="34" patternUnits="userSpaceOnUse">
          <ellipse cx="23" cy="22" rx="6.4" ry="4.6" fill="var(--color-ink)" opacity="0.9" />
          <path
            d="M14.5 24.5C13 12 14 3.2 22.6 2.6c9-.5 12.2 8.3 9.7 20.2"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="34" fill="url(#awas-rings)" />
    </svg>
  )
}
