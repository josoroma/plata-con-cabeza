import {
  CENTURY_COLUMNS,
  SOURCES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { centuryRows } from '@/app/(es)/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CenturyTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Una cartera 60/40 con y sin una quinta parte en tendencia, 1880–2013'
    caption={
      <>
        Simulación de AQR con datos de enero de 1880 a diciembre de 2013. La
        cartera 60/40 reparte entre acciones y bonos de Estados Unidos; la parte
        en tendencia es la estrategia simulada en el mismo documento. Son cifras
        de una simulación, no resultados de una cuenta real.
        <Cite source={SOURCES.AQR_CENTURY_2014} />
      </>
    }
  >
    <CompareTable
      caption='Rendimiento, volatilidad, caída máxima y razón de Sharpe de una cartera 60/40 sola y con 20% en tendencia, de 1880 a 2013'
      rowHeader='Medida'
      columns={CENTURY_COLUMNS}
      rows={centuryRows()}
    />
  </FigureFrame>
)
