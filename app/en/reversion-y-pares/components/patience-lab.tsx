'use client'

import { LabSliders } from '@/app/en/reversion-y-pares/components/lab-sliders'
import { PATIENCE_SERIES } from '@/app/en/reversion-y-pares/constants'
import { usePatienceLab } from '@/app/en/reversion-y-pares/hooks/use-patience-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PatienceLab = () => {
  const lab = usePatienceLab()

  return (
    <FigureFrame
      kind='Lab'
      title='How many years a real premium can spend against you'
      caption='Sample model: each year the premium returns a random value with the mean and the volatility set by the controls, independent of the other years and normally distributed. Real factors do not meet these assumptions to the letter; the calculation only shows how much chance fits around a premium. The horizontal axis counts years.'
    >
      <LabSliders fields={lab.fields} onReset={lab.onReset} />
      <TrendChart
        label='Probability that the cumulative premium is still negative, from 1 to 20 years'
        data={lab.curve}
        series={PATIENCE_SERIES}
        xKey='anios'
        xFormat='number'
        yFormat='percent'
      />
      <SeriesLegend series={PATIENCE_SERIES} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
