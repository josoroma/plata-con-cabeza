'use client'

import {
  EDGE_CHART_LABEL,
  EDGE_SERIES,
  SOURCES,
} from '@/app/(es)/ia-y-agentes/constants'
import { useEdgeCostLab } from '@/app/(es)/ia-y-agentes/hooks/use-edge-cost-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const EdgeCostLab = () => {
  const lab = useEdgeCostLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuánto de la ventaja se comen los costos'
      caption={
        <>
          Modelo simplificado a partir de la estrategia de Lopez-Lira y Tang,
          que cambiaba cerca de 190% de la cartera cada día: el costo diario es
          el costo por ida y vuelta multiplicado por 1,9. La ventaja bruta es un
          supuesto que usted elige. El resultado del año suma los días sin
          reinvertir y antes de impuestos, así que no reproduce el acumulado del
          estudio.
          <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
        </>
      }
    >
      <ControlGrid className='lg:grid-cols-3'>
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
      <div className='flex justify-end px-5 pb-2'>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <BarsChart
        label={EDGE_CHART_LABEL}
        data={lab.bars}
        series={EDGE_SERIES}
        xKey='costo'
        yFormat='signed-percent'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
