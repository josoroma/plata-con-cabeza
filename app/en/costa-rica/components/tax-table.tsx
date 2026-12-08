import {
  TAX_COLUMNS,
  TAX_ROWS,
  TAX_TABLE_SOURCES,
} from '@/app/en/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TaxTable = () => (
  <FigureFrame
    kind='Comparison'
    title='Who charges what on each kind of income'
    caption={
      <>
        Rules in force on December 6, 2026 for a person who lives in Costa Rica
        and is neither a citizen nor a resident of the United States. If bill
        25.796, still in committee on that date, is passed, foreign-source
        income would pay 15% in Costa Rica. Confirm your case with a tax
        professional.
        {TAX_TABLE_SOURCES.map((source) => (
          <Cite key={source.id} source={source} />
        ))}
      </>
    }
  >
    <CompareTable
      caption='Taxes on investment income, in Costa Rica and in the United States, as of December 6, 2026'
      rowHeader='Income'
      columns={TAX_COLUMNS}
      rows={TAX_ROWS}
    />
  </FigureFrame>
)
