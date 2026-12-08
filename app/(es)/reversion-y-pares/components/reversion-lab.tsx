'use client'

import { LabSliders } from '@/app/(es)/reversion-y-pares/components/lab-sliders'
import { MarkerKey } from '@/app/(es)/reversion-y-pares/components/marker-key'
import { REVERSION_MARKER_KEY } from '@/app/(es)/reversion-y-pares/constants'
import { useReversionLab } from '@/app/(es)/reversion-y-pares/hooks/use-reversion-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const ReversionLab = () => {
  const lab = useReversionLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuánto deja un rebote después de pagar cada operación'
      caption={lab.caption}
    >
      <div className='flex min-w-0 flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>La serie</p>
        <ChoiceField
          label='Comportamiento de la serie'
          options={lab.regime.options}
          value={lab.regime.value}
          onChange={lab.regime.onChange}
        />
      </div>
      <LabSliders fields={lab.fields} onReset={lab.onReset} />
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={lab.scenario}
          label={lab.label}
          kind='line'
          height={260}
        />
      </div>
      <ChartLegend scenario={lab.scenario} />
      <MarkerKey items={REVERSION_MARKER_KEY} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
