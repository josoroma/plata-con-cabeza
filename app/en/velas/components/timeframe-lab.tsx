'use client'

import { useTimeframeLab } from '@/app/en/velas/hooks/use-timeframe-lab'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TimeframeLab = () => {
  const { choice, scenario, label, reading } = useTimeframeLab()

  return (
    <FigureFrame
      kind='Lab'
      title='Ten hours of prices, three ways to sum them up'
      caption={<span aria-live='polite'>{reading}</span>}
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Length of each candle'
          options={choice.options}
          value={choice.value}
          onChange={choice.onChange}
        />
      </div>
      <div className='px-1 pb-2 sm:px-2'>
        <CandleChart scenario={scenario} label={label} height={280} showTime />
      </div>
    </FigureFrame>
  )
}
