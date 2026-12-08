'use client'

import {
  RANKER_CAPTION,
  RANKER_LEGEND,
  RANKER_SERIES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { useMomentumRanker } from '@/app/(es)/tendencia-y-momentum/hooks/use-momentum-ranker'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const MomentumRanker = () => {
  const lab = useMomentumRanker()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Seis activos, dos maneras de elegir'
      caption={RANKER_CAPTION}
    >
      <div className='flex flex-wrap gap-x-6 gap-y-3 px-5 pb-4'>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            Periodo que mira la regla
          </p>
          <ChoiceField
            label='Periodo que mira la regla'
            options={lab.lookback.options}
            value={lab.lookback.value}
            onChange={lab.lookback.onChange}
          />
        </div>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            Regla
          </p>
          <ChoiceField
            label='Regla'
            options={lab.rule.options}
            value={lab.rule.value}
            onChange={lab.rule.onChange}
          />
        </div>
      </div>
      <BarsChart
        label={lab.label}
        data={lab.data}
        series={RANKER_SERIES}
        xKey='activo'
        yFormat='signed-percent'
        size='sm'
      />
      <SeriesLegend series={RANKER_LEGEND} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
      <CompareTable
        caption='Qué compra cada regla con el periodo elegido'
        rowHeader='Activo'
        columns={lab.columns}
        rows={lab.rows}
      />
    </FigureFrame>
  )
}
