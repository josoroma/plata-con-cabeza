import { COST_COLUMNS } from '@/app/en/portafolio/constants'
import { behaviourFacts, costRows } from '@/app/en/portafolio/utils'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CostTable = () => {
  const rows = costRows()
  const facts = behaviourFacts()

  return (
    <FigureFrame
      kind='Comparison'
      title='What a yearly cost takes'
      caption={`Calculation with ${facts.costAmount} invested once for ${facts.costYears} years and an assumed return of ${facts.costRate} a year before costs. That return is an assumption for the calculation, not a forecast. The cost is charged on the balance, so the share that is lost does not change with the assumed return.`}
    >
      <CompareTable
        caption='Final balance for each yearly cost, and how much less it is than with no costs'
        rowHeader='Yearly cost'
        columns={COST_COLUMNS}
        rows={rows}
      />
    </FigureFrame>
  )
}
