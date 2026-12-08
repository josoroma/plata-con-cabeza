'use client'

import { LabSliders } from '@/app/en/reversion-y-pares/components/lab-sliders'
import { CARRY_SERIES } from '@/app/en/reversion-y-pares/constants'
import { useCarryLab } from '@/app/en/reversion-y-pares/hooks/use-carry-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CarryLab = () => {
  const lab = useCarryLab()

  return (
    <FigureFrame
      kind='Lab'
      title='A year of saving in colones or in dollars'
      caption='Sample calculation: what a one-year deposit in each currency pays back after withholding, measured in colones at maturity, depending on how much the dollar changes that year. The dotted line marks the amount deposited. It does not include the gap between the buying and selling price of the dollar at the bank counter.'
    >
      <LabSliders fields={lab.fields} onReset={lab.onReset} />
      <p className='px-5 pb-4 text-xs leading-5 text-muted-foreground'>
        {lab.assumptions}
      </p>
      <TrendChart
        label='What a year of saving in colones and in dollars leaves, measured in colones, depending on the change in the dollar over the year'
        data={lab.curve}
        series={CARRY_SERIES}
        xKey='variacion'
        xFormat='signed-percent'
        yFormat='colones'
        fitY
        reference={lab.deposited}
      />
      <SeriesLegend series={CARRY_SERIES} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
