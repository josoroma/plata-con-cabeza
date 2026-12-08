'use client'

import { useGapLab } from '@/app/(es)/bots-de-trading/hooks/use-gap-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const GapLab = () => {
  const {
    path,
    fields,
    scenario,
    label,
    stats,
    reading,
    assumptions,
    onReset,
  } = useGapLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Un stop y un stop-límite en la misma caída'
      caption={assumptions}
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <ChoiceField
          label='Qué hace el precio después de la caída'
          options={path.options}
          value={path.value}
          onChange={path.onChange}
        />
        <Button variant='outline' size='sm' onClick={onReset}>
          Volver al inicio
        </Button>
      </div>
      <ControlGrid>
        {fields.map((field) => (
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
      <div className='border-t px-1 pt-3 pb-2 sm:px-2'>
        <CandleChart scenario={scenario} label={label} height={260} />
      </div>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
