import { POLICY_COLUMNS, POLICY_ROWS } from '@/app/en/portafolio/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PolicyTable = () => (
  <FigureFrame
    kind='Comparison'
    title='An investment policy on one page'
    caption='The right-hand column is a made-up example to show the level of detail. Its figures do not describe anyone and do not suggest an allocation.'
  >
    <CompareTable
      caption='Parts of an investment policy: what each one puts in writing and a made-up example of how it is worded'
      rowHeader='Part'
      columns={POLICY_COLUMNS}
      rows={POLICY_ROWS}
    />
  </FigureFrame>
)
