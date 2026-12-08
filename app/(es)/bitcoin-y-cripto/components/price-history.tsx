'use client'

import { usePriceHistory } from '@/app/(es)/bitcoin-y-cripto/hooks/use-price-history'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PriceHistory = () => {
  const { options, value, onChange, view } = usePriceHistory()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Bitcoin frente al Nasdaq-100, año por año'
      caption='2026* llega hasta el 6 de diciembre para bitcoin y hasta el 4 de diciembre para el Nasdaq-100. Cálculos propios sobre cierres diarios; el Nasdaq-100 no incluye dividendos.'
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Qué comparar'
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
