import { COMPARISON_SOURCES } from '@/app/en/mercados-e-indices/constants'
import { indexComparison } from '@/app/en/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const IndexComparison = () => {
  const table = indexComparison()

  return (
    <FigureFrame
      kind='Comparison'
      title='S&P 500 and Nasdaq-100, side by side'
      caption={
        <>
          The weights are those of the funds that copy each index. The standard
          deviation and the extreme years come from calendar-year returns in
          dollars: with dividends for the S&amp;P 500 and price only for the
          Nasdaq-100.
          {COMPARISON_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <CompareTable
        caption='Comparison of the S&P 500 and the Nasdaq-100: what they include, how they are built, concentration and extreme returns'
        rowHeader='Criterion'
        columns={table.columns}
        rows={table.rows}
      />
    </FigureFrame>
  )
}
