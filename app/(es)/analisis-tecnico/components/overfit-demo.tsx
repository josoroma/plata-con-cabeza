'use client'

import { useOverfitDemo } from '@/app/(es)/analisis-tecnico/hooks/use-overfit-demo'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const OverfitDemo = () => {
  const demo = useOverfitDemo()

  return (
    <FigureFrame
      kind='Simulador'
      title='Elegir la mejor regla con la mitad de los datos'
      caption={demo.caption}
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>
          Combinaciones de medias que se prueban en la primera mitad
        </p>
        <ChoiceField
          label='Combinaciones de medias que se prueban'
          options={demo.breadth.options}
          value={demo.breadth.value}
          onChange={demo.breadth.onChange}
        />
      </div>
      <div className='flex flex-wrap items-center gap-2 px-5 pb-3'>
        <span className='mr-2 font-mono text-xs text-muted-foreground'>
          {demo.runLabel}
        </span>
        <Button size='sm' disabled={!demo.canAdvance} onClick={demo.onNext}>
          Otra serie
        </Button>
        <Button
          variant='outline'
          size='sm'
          disabled={!demo.canAdvance}
          onClick={demo.onBatch}
        >
          {demo.batchLabel}
        </Button>
        <Button
          variant='ghost'
          size='sm'
          disabled={!demo.canRestart}
          onClick={demo.onRestart}
        >
          Volver a la primera
        </Button>
      </div>
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={demo.scenario}
          label={demo.label}
          height={280}
          showTime
        />
      </div>
      <ChartLegend scenario={demo.scenario} />
      <StatRow stats={demo.stats} className='border-t' />
      <Reading>{demo.reading}</Reading>
      <Reading>{demo.tally}</Reading>
    </FigureFrame>
  )
}
