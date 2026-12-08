'use client'

import { DCA_SERIES } from '@/app/en/bitcoin-y-cripto/constants'
import { useDcaSimulator } from '@/app/en/bitcoin-y-cripto/hooks/use-dca-simulator'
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
      kind='Simulator'
      title='Monthly purchases by starting month'
      caption='The chart shows the result of each plan, as a percentage of what was put in, as of December 6, 2026. No fees.'
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p className='text-sm text-muted-foreground'>First month of buying</p>
        <ChoiceField
          label='First month of buying'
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
        label='Result of a monthly bitcoin purchase plan by the month it started, as of December 6, 2026'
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
