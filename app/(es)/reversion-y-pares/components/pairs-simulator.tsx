'use client'

import { LabSliders } from '@/app/(es)/reversion-y-pares/components/lab-sliders'
import { MarkerKey } from '@/app/(es)/reversion-y-pares/components/marker-key'
import { PAIRS_MARKER_KEY } from '@/app/(es)/reversion-y-pares/constants'
import { usePairsSimulator } from '@/app/(es)/reversion-y-pares/hooks/use-pairs-simulator'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PairsSimulator = () => {
  const sim = usePairsSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Dos acciones que se separan y vuelven, hasta que dejan de volver'
      caption={sim.caption}
    >
      <div className='flex min-w-0 flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>La relación</p>
        <ChoiceField
          label='Qué pasa con la relación entre las dos acciones'
          options={sim.regime.options}
          value={sim.regime.value}
          onChange={sim.regime.onChange}
        />
      </div>
      <LabSliders fields={sim.fields} onReset={sim.onReset} />
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={sim.scenario}
          label={sim.label}
          kind='line'
          height={260}
        />
      </div>
      <ChartLegend scenario={sim.scenario} />
      <MarkerKey items={PAIRS_MARKER_KEY} />
      <StatRow stats={sim.stats} className='border-t' />
      <Reading>{sim.reading}</Reading>
    </FigureFrame>
  )
}
