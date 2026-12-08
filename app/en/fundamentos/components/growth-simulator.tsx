'use client'

import { LabSliders } from '@/app/en/fundamentos/components/lab-sliders'
import { GROWTH_SERIES } from '@/app/en/fundamentos/constants'
import { useGrowthSimulator } from '@/app/en/fundamentos/hooks/use-growth-simulator'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const GrowthSimulator = () => {
  const { fields, data, stats, reading, onReset } = useGrowthSimulator()

  return (
    <FigureFrame
      kind='Simulator'
      title='Contributions, time and return'
      caption='Projection in colones with a fixed return and fixed inflation, with no fees or taxes. Contributions go in at the end of each month and are not adjusted for inflation. The result illustrates the effect of time; it does not predict a balance.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={GROWTH_SERIES} />
      <TrendChart
        label='Line chart: projected balance, amount contributed and balance in today’s money, year by year'
        data={data}
        series={GROWTH_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
        size='lg'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
