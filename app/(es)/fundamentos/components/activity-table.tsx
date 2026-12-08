import {
  ACTIVITY_COLUMNS,
  ACTIVITY_ROWS,
} from '@/app/(es)/fundamentos/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const ActivityTable = () => (
  <FigureFrame kind='Comparación' title='Tres maneras de usar el mismo mercado'>
    <CompareTable
      caption='Diferencias entre invertir, hacer trading y apostar'
      rowHeader='Criterio'
      columns={ACTIVITY_COLUMNS}
      rows={ACTIVITY_ROWS}
    />
  </FigureFrame>
)
