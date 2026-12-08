'use client'

import { SeriesLegend } from '@/app/(es)/gestion-de-riesgo/components/series-legend'
import { STREAK_START } from '@/app/(es)/gestion-de-riesgo/constants'
import { useStreakSimulator } from '@/app/(es)/gestion-de-riesgo/hooks/use-streak-simulator'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const StreakSimulator = () => {
  const { fields, view, panel, onResample, onReset } = useStreakSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Rachas, caídas y tamaño de la apuesta'
      caption='Datos simulados. Cada operación gana o pierde al azar con la tasa de aciertos elegida, y cada resultado vale lo mismo en R. Las cifras dependen de esos supuestos y no pronostican ninguna cuenta real.'
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <ChoiceField
          label='Qué mostrar'
          options={view.options}
          value={view.value}
          onChange={view.onChange}
        />
        <div className='flex flex-wrap gap-2'>
          <Button variant='outline' size='sm' onClick={onResample}>
            Otra muestra
          </Button>
          <Button variant='ghost' size='sm' onClick={onReset}>
            Volver al inicio
          </Button>
        </div>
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
      <div className='border-t pt-3'>
        <TrendChart
          label={panel.chart.label}
          data={panel.chart.data}
          series={panel.chart.series}
          xKey='trade'
          yFormat='number'
          xFormat='number'
          reference={STREAK_START}
          size='lg'
        />
      </div>
      <SeriesLegend items={panel.chart.legend} />
      <StatRow stats={panel.stats} className='border-t' />
      <Reading>{panel.reading}</Reading>
    </FigureFrame>
  )
}
