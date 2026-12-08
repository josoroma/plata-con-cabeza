import { GROWTH_SERIES } from '@/app/(es)/constants'
import { growthData, growthReading, growthStats } from '@/app/(es)/utils'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { RETURN_SOURCES } from '@/lib/data/constants'

export const GrowthFigure = () => (
  <FigureFrame
    kind='Gráfico'
    title='USD 100 en el S&P 500 con dividendos, de 1990 a 2025'
    caption={
      <>
        Rendimiento nominal en dólares, con dividendos reinvertidos, antes de
        costos e impuestos.
        <Cite source={RETURN_SOURCES.SP500_TR} /> Lo que pasó en esos años no
        dice qué pasará en los siguientes.
      </>
    }
  >
    <TrendChart
      label='Valor de 100 dólares invertidos en el S&P 500 con dividendos reinvertidos, año por año, de 1990 a 2025'
      data={growthData()}
      series={GROWTH_SERIES}
      xKey='year'
      yFormat='dollars'
    />
    <StatRow stats={growthStats()} className='border-t' />
    <Reading>{growthReading()}</Reading>
  </FigureFrame>
)
