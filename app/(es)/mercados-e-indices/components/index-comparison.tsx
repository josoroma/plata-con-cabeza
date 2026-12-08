import { COMPARISON_SOURCES } from '@/app/(es)/mercados-e-indices/constants'
import { indexComparison } from '@/app/(es)/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const IndexComparison = () => {
  const table = indexComparison()

  return (
    <FigureFrame
      kind='Comparación'
      title='S&P 500 y Nasdaq-100, lado a lado'
      caption={
        <>
          Los pesos son los de los fondos que copian cada índice. La desviación
          estándar y los años extremos salen de los rendimientos por año
          calendario en dólares: con dividendos para el S&amp;P 500 y solo
          precio para el Nasdaq-100.
          {COMPARISON_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <CompareTable
        caption='Comparación entre el S&P 500 y el Nasdaq-100: qué incluyen, cómo se arman, concentración y rendimientos extremos'
        rowHeader='Criterio'
        columns={table.columns}
        rows={table.rows}
      />
    </FigureFrame>
  )
}
