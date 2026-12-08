'use client'

import { MarkerKey } from '@/app/(es)/reversion-y-pares/components/marker-key'
import { LabSliders } from '@/app/en/reversion-y-pares/components/lab-sliders'
import { PAIRS_MARKER_KEY } from '@/app/en/reversion-y-pares/constants'
import { usePairsSimulator } from '@/app/en/reversion-y-pares/hooks/use-pairs-simulator'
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
      kind='Simulator'
      title='Two stocks that drift apart and come back, until they stop coming back'
      caption={sim.caption}
    >
      <div className='flex min-w-0 flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>The relationship</p>
        <ChoiceField
          label='What happens to the relationship between the two stocks'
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
