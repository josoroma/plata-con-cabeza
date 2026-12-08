'use client'

import { SOURCES } from '@/app/(es)/backtesting/constants'
import { useTrackRecordLab } from '@/app/(es)/backtesting/hooks/use-track-record-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const TrackRecordLab = () => {
  const lab = useTrackRecordLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuántos años de historial pide un Sharpe'
      caption={
        <>
          {lab.caption}
          <Cite source={SOURCES.BAILEY_MINTRL_2012} />
        </>
      }
    >
      <ControlGrid>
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
      <div className='flex flex-wrap items-end gap-x-8 gap-y-3 px-5 pb-3'>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            Frecuencia de los datos
          </p>
          <ChoiceField
            label='Frecuencia de los datos'
            options={lab.frequency.options}
            value={lab.frequency.value}
            onChange={lab.frequency.onChange}
          />
        </div>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            Confianza exigida
          </p>
          <ChoiceField
            label='Confianza exigida'
            options={lab.confidence.options}
            value={lab.confidence.value}
            onChange={lab.confidence.onChange}
          />
        </div>
        <Button
          variant='ghost'
          size='sm'
          className='ml-auto'
          onClick={lab.onReset}
        >
          Volver al inicio
        </Button>
      </div>
      <BarsChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='sharpe'
        yFormat='decimal'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
