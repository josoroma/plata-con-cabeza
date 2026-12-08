import { DRAWDOWN_TABLE_SOURCES } from '@/app/(es)/mercados-e-indices/constants'
import { drawdownTable } from '@/app/(es)/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DrawdownTable = () => {
  const table = drawdownTable()

  return (
    <FigureFrame
      kind='Comparación'
      title='Caídas grandes, cada una con su forma de medirla'
      caption={
        <>
          Cifras en dólares, tal como las publica cada fuente. SPY y QQQ son los
          fondos que copian al S&amp;P 500 y al Nasdaq-100.
          {DRAWDOWN_TABLE_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <CompareTable
        caption='Caídas del S&P 500, el Nasdaq-100 y los índices de MSCI, con la base de medición y la fecha de recuperación'
        rowHeader='Episodio'
        columns={table.columns}
        rows={table.rows}
      />
    </FigureFrame>
  )
}
