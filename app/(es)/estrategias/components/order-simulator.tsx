'use client'

import { useOrderSimulator } from '@/app/(es)/estrategias/hooks/use-order-simulator'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const OrderSimulator = () => {
  const sim = useOrderSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Una orden, sesión por sesión'
      caption={sim.caption}
    >
      <div className='flex flex-col gap-2 px-5 pb-3'>
        <p className='text-sm text-muted-foreground'>Tipo de orden</p>
        <ChoiceField
          label='Tipo de orden'
          options={sim.type.options}
          value={sim.type.value}
          onChange={sim.type.onChange}
        />
        <p className='text-sm leading-6'>{sim.summary}</p>
      </div>
      {sim.fields.length > 0 && (
        <ControlGrid className='sm:grid-cols-2'>
          {sim.fields.map((field) => (
            <SliderField
              key={field.id}
              label={field.label}
              display={field.display}
              value={field.value}
              min={field.min}
              max={field.max}
              step={field.step}
              onChange={field.onChange}
            />
          ))}
        </ControlGrid>
      )}
      <div className='px-1 sm:px-2'>
        <CandleChart scenario={sim.scenario} label={sim.label} height={280} />
      </div>
      <div className='flex flex-wrap items-center gap-2 border-t px-5 py-3'>
        <Button size='sm' onClick={sim.onStep} disabled={!sim.canStep}>
          Siguiente sesión
        </Button>
        <Button
          variant='outline'
          size='sm'
          onClick={sim.onFinish}
          disabled={!sim.canStep}
        >
          Ver hasta el final
        </Button>
        <Button
          variant='ghost'
          size='sm'
          onClick={sim.onRestart}
          disabled={!sim.canRestart}
        >
          Empezar de nuevo
        </Button>
        <p className='ml-auto text-xs text-muted-foreground tabular-nums'>
          {sim.progress}
        </p>
      </div>
      <StatRow stats={sim.stats} className='border-t' />
      <Reading>{sim.reading}</Reading>
    </FigureFrame>
  )
}
