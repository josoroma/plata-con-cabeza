import { DRAWDOWN_TABLE_SOURCES } from '@/app/en/mercados-e-indices/constants'
import { drawdownTable } from '@/app/en/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DrawdownTable = () => {
  const table = drawdownTable()

  return (
    <FigureFrame
      kind='Comparison'
      title='Large falls, each with its own way of measuring'
      caption={
        <>
          Figures in dollars, as each source publishes them. SPY and QQQ are the
          funds that copy the S&amp;P 500 and the Nasdaq-100.
          {DRAWDOWN_TABLE_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <CompareTable
        caption='Falls of the S&P 500, the Nasdaq-100 and the MSCI indexes, with the measurement basis and the recovery date'
        rowHeader='Episode'
        columns={table.columns}
        rows={table.rows}
      />
    </FigureFrame>
  )
}
