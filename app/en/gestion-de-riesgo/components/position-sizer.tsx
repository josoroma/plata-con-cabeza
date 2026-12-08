'use client'

import { NumberField } from '@/app/(es)/gestion-de-riesgo/components/number-field'
import { usePositionSizer } from '@/app/en/gestion-de-riesgo/hooks/use-position-sizer'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const PositionSizer = () => {
  const { currency, riskFields, fields, stats, warning, reading, onReset } =
    usePositionSizer()

  return (
    <FigureFrame
      kind='Lab'
      title='How many units fit your risk'
      caption='Example prices. The calculation assumes the stop fills at its price; a gap or slippage can make the loss worse.'
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <ChoiceField
          label='Account currency'
          options={currency.options}
          value={currency.value}
          onChange={currency.onChange}
        />
        <Button variant='outline' size='sm' onClick={onReset}>
          Reset
        </Button>
      </div>
      <ControlGrid>
        {fields.map((field) => (
          <NumberField
            key={field.id}
            label={field.label}
            value={field.value}
            step={field.step}
            prefix={field.prefix}
            onChange={field.onChange}
          />
        ))}
        {riskFields.map((field) => (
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
      <StatRow stats={stats} className='border-t' />
      {warning && (
        <p
          role='status'
          className='mx-5 mb-4 rounded-2xl bg-bear/10 px-4 py-3 text-sm leading-6'
        >
          <strong className='font-medium text-bear'>Needs leverage.</strong>{' '}
          {warning}
        </p>
      )}
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
