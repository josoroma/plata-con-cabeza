'use client'

import { LabSliders } from '@/app/en/fundamentos/components/lab-sliders'
import { EMERGENCY_SERIES } from '@/app/en/fundamentos/constants'
import { useEmergencyFund } from '@/app/en/fundamentos/hooks/use-emergency-fund'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EmergencyFundLab = () => {
  const { fields, data, stats, reading, onReset } = useEmergencyFund()

  return (
    <FigureFrame
      kind='Lab'
      title='Your emergency fund'
      caption='The account adds no interest: in this fund, being able to take the money out matters more than what it earns. What you move here does not leave your browser.'
    >
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={EMERGENCY_SERIES} />
      <TrendChart
        label='Line chart: the emergency fund in colones month by month, compared with the target'
        data={data}
        series={EMERGENCY_SERIES}
        xKey='month'
        yFormat='compact'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
