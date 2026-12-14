import { useMemo } from 'react'
import { doodlePaths, type DoodleKind } from '../../lib/doodles'
import { blobPath, hashSeed } from '../../lib/handDrawn'
import { toneFill, type Tone } from '../../lib/tones'
import { InkPath } from './InkPath'

interface Props {
  kind: DoodleKind
  seed?: number | string
  /** macchia di colore "fuori registro" dietro al disegno */
  blob?: Tone | null
  delay?: number
  className?: string
}

/** Piccolo disegno a pennarello (lampadina, matita, sneaker, pennello, stella, cuore). */
export function Doodle({ kind, seed = 1, blob = 'pink', delay = 0, className }: Props) {
  const paths = useMemo(() => doodlePaths(kind, seed), [kind, seed])
  const blobD = useMemo(() => blobPath(24, hashSeed(`${kind}${seed}`), 8, 0.4), [kind, seed])
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className} style={{ overflow: 'visible' }}>
      {blob && <path d={blobD} transform="translate(13 15)" fill={toneFill[blob]} opacity={0.95} />}
      <g style={{ filter: 'url(#awas-rough)' }}>
        {paths.map((p, i) => (
          <InkPath
            key={i}
            d={p.d}
            strokeWidth={p.thin ? 1.5 : 2.5}
            delay={delay + i * 0.07}
            duration={0.55}
          />
        ))}
      </g>
    </svg>
  )
}
