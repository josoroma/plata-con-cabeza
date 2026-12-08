'use client'

import { LabSliders } from '@/app/en/fundamentos/components/lab-sliders'
import { EROSION_SERIES, SOURCES } from '@/app/en/fundamentos/constants'
import { usePurchasingPower } from '@/app/en/fundamentos/hooks/use-purchasing-power'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PurchasingPowerLab = () => {
  const { fields, data, stats, reading, onReset } = usePurchasingPower()

  return (
    <FigureFrame
      kind='Lab'
      title='What the same money buys over the years'
      caption={
        <>
          Inflation and interest are assumptions that stay the same every year.
          The inflation control starts at the Central Bank’s target.
          <Cite source={SOURCES.NACION_TPM_2026} />
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={EROSION_SERIES} />
      <TrendChart
        label='Line chart: the account balance in colones and what that balance buys in today’s money, year by year'
        data={data}
        series={EROSION_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
