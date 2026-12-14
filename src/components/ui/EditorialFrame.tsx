import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { SectionDivider } from '../decorations/SectionDivider'
import { WhiteNode } from './WhiteNode'

interface Props {
  /** lato della colonna fotografica su desktop */
  mediaSide?: 'left' | 'right'
  /** larghezza della colonna di testo in % (desktop) */
  split?: number
  /** dove sta il cerchio bianco sulla linea verticale */
  node?: 'top' | 'bottom'
  /** rapporto della colonna fotografica, es. "1 / 1" */
  mediaRatio?: string
  /** titolo (su mobile viene prima della foto) */
  head: ReactNode
  /** testi (su mobile vengono dopo la foto) */
  body?: ReactNode
  media: ReactNode
  /** decorazioni posizionate in assoluto rispetto alla cornice */
  decor?: ReactNode
  seed?: number
  className?: string
}

/**
 * La composizione del riferimento: due linee nere orizzontali, una verticale
 * che separa testo e fotografia, un cerchio bianco nel punto d'incontro.
 * Su mobile resta l'idea editoriale (linee sopra/sotto, foto tra titolo e testo)
 * ma la struttura è ridisegnata per lo schermo stretto.
 */
export function EditorialFrame({
  mediaSide = 'right',
  split = 53,
  node = 'bottom',
  mediaRatio = '1 / 1',
  head,
  body,
  media,
  decor,
  seed = 1,
  className,
}: Props) {
  // "4 / 5" → altezza = 125% della larghezza (serve a riservare lo spazio e a far
  // riempire alla foto tutta l'altezza della cornice quando il testo è più alto)
  const [rw, rh] = mediaRatio.split('/').map((n) => parseFloat(n))
  const mediaH = `${((rh || 1) / (rw || 1)) * 100}%`
  return (
    <div
      className={cn('frame', mediaSide === 'left' && 'frame--media-left', className)}
      style={{ '--split': `${split}%`, '--media-h': mediaH } as CSSProperties}
    >
      <SectionDivider seed={seed} className="frame__line frame__line--top" />
      <SectionDivider seed={seed + 1} delay={0.15} className="frame__line frame__line--bottom" />
      <SectionDivider orientation="v" seed={seed + 2} delay={0.25} className="frame__vline" />
      <WhiteNode className={cn('frame__node', node === 'top' ? 'frame__node--top' : 'frame__node--bottom')} />

      <div className="frame__text">
        <div className="frame__head">{head}</div>
        {body && <div className="frame__body">{body}</div>}
      </div>
      <div className="frame__media">{media}</div>
      {decor}
    </div>
  )
}
