'use client'

import { DCA_SERIES } from '@/app/(es)/bitcoin-y-cripto/constants'
import { useDcaSimulator } from '@/app/(es)/bitcoin-y-cripto/hooks/use-dca-simulator'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DcaSimulator = () => {
  const plan = useDcaSimulator()

  return (
    <FigureFrame
      kind='Simulador'
      title='Compras mensuales según el mes de inicio'
      caption='El gráfico muestra el resultado de cada plan, en porcentaje sobre lo aportado, al 6 de diciembre de 2026. Sin comisiones.'
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>Primer mes de compra</p>
        <ChoiceField
          label='Primer mes de compra'
          options={plan.options}
          value={plan.value}
          onChange={plan.onChange}
        />
      </div>
      <ControlGrid className='sm:grid-cols-1'>
        {plan.fields.map((field) => (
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
      <StatRow stats={plan.stats} className='border-t' />
      <BarsChart
        label='Resultado de un plan de compras mensuales de bitcoin según el mes en que empezó, al 6 de diciembre de 2026'
        data={plan.data}
        series={DCA_SERIES}
        xKey='start'
        yFormat='signed-percent'
        size='sm'
      />
      <Reading>{plan.reading}</Reading>
    </FigureFrame>
  )
}
