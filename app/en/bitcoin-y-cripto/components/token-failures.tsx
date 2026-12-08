import { FAILED_TOKENS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { FAILED_SERIES } from '@/app/en/bitcoin-y-cripto/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TokenFailures = () => (
  <FigureFrame
    kind='Chart'
    title='Tokens that stopped trading, by year'
    caption='Of about 25.2 million tokens registered between July 2021 and December 2025, 13.4 million no longer show any activity. Source: CoinGecko.'
  >
    <BarsChart
      label='Number of tokens that stopped trading each year, from 2021 to 2025'
      data={FAILED_TOKENS}
      series={FAILED_SERIES}
      xKey='year'
      yFormat='compact'
      size='sm'
    />
  </FigureFrame>
)
