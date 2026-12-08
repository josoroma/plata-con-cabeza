'use client'

import { useLevelLab } from '@/app/(es)/analisis-tecnico/hooks/use-level-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const LevelLab = () => {
  const lab = useLevelLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Mueva la línea y cuente los toques'
      caption={lab.caption}
    >
      <ControlGrid className='sm:grid-cols-1'>
        {lab.fields.map((field) => (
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
      <div className='px-1 pb-2 sm:px-2'>
        <CandleChart
          scenario={lab.scenario}
          label={lab.label}
          height={280}
          showTime
        />
      </div>
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>
        <strong className='font-medium text-foreground'>
          {lab.verdict.name}.
        </strong>{' '}
        {lab.verdict.text}
      </Reading>
    </FigureFrame>
  )
}
