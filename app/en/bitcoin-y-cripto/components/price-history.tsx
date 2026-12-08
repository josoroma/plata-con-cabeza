'use client'

import { usePriceHistory } from '@/app/en/bitcoin-y-cripto/hooks/use-price-history'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PriceHistory = () => {
  const { options, value, onChange, view } = usePriceHistory()

  return (
    <FigureFrame
      kind='Chart'
      title='Bitcoin against the Nasdaq-100, year by year'
      caption='2026* runs to December 6 for bitcoin and to December 4 for the Nasdaq-100. The course’s own calculations on daily closes; the Nasdaq-100 figures do not include dividends.'
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='What to compare'
          options={options}
          value={value}
          onChange={onChange}
        />
      </div>
      <BarsChart
        label={view.label}
        data={view.data}
        series={view.series}
        xKey='year'
        yFormat={view.format}
      />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
