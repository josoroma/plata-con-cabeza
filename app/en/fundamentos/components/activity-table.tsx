import { ACTIVITY_COLUMNS, ACTIVITY_ROWS } from '@/app/en/fundamentos/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const ActivityTable = () => (
  <FigureFrame kind='Comparison' title='Three ways to use the same market'>
    <CompareTable
      caption='Differences between investing, trading and betting'
      rowHeader='Criterion'
      columns={ACTIVITY_COLUMNS}
      rows={ACTIVITY_ROWS}
    />
  </FigureFrame>
)
