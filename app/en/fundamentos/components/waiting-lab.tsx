'use client'

import { LabSliders } from '@/app/en/fundamentos/components/lab-sliders'
import { WAITING_SERIES } from '@/app/en/fundamentos/constants'
import { useWaitingLab } from '@/app/en/fundamentos/hooks/use-waiting-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const WaitingLab = () => {
  const { fields, data, stats, reading, onReset } = useWaitingLab()

  return (
    <FigureFrame
      kind='Lab'
      title='The same contribution, starting today or later'
      caption='The same monthly contribution and the same assumed return in both cases, in colones, with no fees or taxes. The rate needed to catch up is searched up to 100% a year.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={WAITING_SERIES} />
      <TrendChart
        label='Line chart: the balance of someone who starts contributing today and of someone who starts a few years later, year by year'
        data={data}
        series={WAITING_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
