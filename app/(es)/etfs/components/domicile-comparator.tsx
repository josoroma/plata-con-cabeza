'use client'

import { SliderPanel } from '@/app/(es)/etfs/components/slider-panel'
import { DOMICILE_SERIES } from '@/app/(es)/etfs/constants'
import { useDomicileComparator } from '@/app/(es)/etfs/hooks/use-domicile-comparator'
import { domicileNote } from '@/app/(es)/etfs/utils'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DomicileComparator = () => {
  const { fields, data, stats, reading, label, onReset } =
    useDomicileComparator()
  const note = domicileNote()

  return (
    <FigureFrame
      kind='Simulador'
      title='Retención y sucesión según el domicilio'
      caption={note}
    >
      <SliderPanel fields={fields} onReset={onReset} />
      <SeriesLegend series={DOMICILE_SERIES} />
      <TrendChart
        label={label}
        data={data}
        series={DOMICILE_SERIES}
        xKey='year'
        xFormat='years'
        yFormat='compact'
        size='md'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
