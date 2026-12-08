'use client'

import { SliderPanel } from '@/app/en/etfs/components/slider-panel'
import { FEE_SERIES } from '@/app/en/etfs/constants'
import { useFeeDrag } from '@/app/en/etfs/hooks/use-fee-drag'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FeeDragSimulator = () => {
  const { fields, data, stats, reading, label, onReset } = useFeeDrag()

  return (
    <FigureFrame
      kind='Simulator'
      title='Two fees on the same index'
      caption='A projection in dollars with an assumed gross return, the same for both funds and constant every year. The fee comes out of the balance month by month, and contributions go in at the end of each month. It leaves out taxes, the spread and broker commissions. It illustrates the effect of the fee; it does not predict any balance.'
    >
      <SliderPanel fields={fields} onReset={onReset} />
      <SeriesLegend series={FEE_SERIES} />
      <TrendChart
        label={label}
        data={data}
        series={FEE_SERIES}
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
