import { POLICY_COLUMNS, POLICY_ROWS } from '@/app/(es)/portafolio/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PolicyTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Una política de inversión en una página'
    caption='La columna de la derecha es un ejemplo inventado para mostrar el nivel de detalle. Sus cifras no describen a nadie ni sugieren un reparto.'
  >
    <CompareTable
      caption='Partes de una política de inversión: qué deja escrito cada una y un ejemplo inventado de cómo se redacta'
      rowHeader='Parte'
      columns={POLICY_COLUMNS}
      rows={POLICY_ROWS}
    />
  </FigureFrame>
)
