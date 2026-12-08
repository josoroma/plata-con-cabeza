import { BALANCE_COLUMNS, BALANCE_ROWS } from '@/app/en/portafolio/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const BalanceTable = () => (
  <FigureFrame
    kind='Comparison'
    title='What is already part of your portfolio'
    caption='Each row is one part of the wealth of a salaried worker in Costa Rica, with the currency and the risk it already carries.'
  >
    <CompareTable
      caption='ROP, pension from la Caja, home, salary, debts and savings: what currency they are in, what they resemble and what they add to the whole'
      rowHeader='Part'
      columns={BALANCE_COLUMNS}
      rows={BALANCE_ROWS}
    />
  </FigureFrame>
)
