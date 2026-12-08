import {
  FAILED_SERIES,
  FAILED_TOKENS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TokenFailures = () => (
  <FigureFrame
    kind='Gráfico'
    title='Tokens que dejaron de negociarse, por año'
    caption='De unos 25,2 millones de tokens registrados entre julio de 2021 y diciembre de 2025, 13,4 millones ya no tienen actividad. Fuente: CoinGecko.'
  >
    <BarsChart
      label='Cantidad de tokens que dejaron de negociarse cada año, de 2021 a 2025'
      data={FAILED_TOKENS}
      series={FAILED_SERIES}
      xKey='year'
      yFormat='compact'
      size='sm'
    />
  </FigureFrame>
)
