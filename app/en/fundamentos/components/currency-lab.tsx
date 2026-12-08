'use client'

import { LabSliders } from '@/app/en/fundamentos/components/lab-sliders'
import { CURRENCY_SERIES, SOURCES } from '@/app/en/fundamentos/constants'
import { useCurrencyLab } from '@/app/en/fundamentos/hooks/use-currency-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CurrencyLab = () => {
  const { fields, data, stats, reading, onReset } = useCurrencyLab()

  return (
    <FigureFrame
      kind='Lab'
      title='Saving in dollars and spending in colones'
      caption={
        <>
          Each bar is the same sum changed into dollars on a different date, at
          that day’s Monex weighted average, and sold at the exchange rate you
          choose.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} />
          <Cite source={SOURCES.TC_EL_FINANCIERO_2023} />
          <Cite source={SOURCES.TC_OBSERVADOR_2026} /> The control runs from
          ₡440 to ₡700, a range that includes Monex’s all-time low and high.
          <Cite source={SOURCES.TC_LA_NACION_2026} /> The calculation leaves out
          interest and the spread between the buying and the selling price.
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Bar chart: gain or loss in colones of savings changed into dollars on four dates, depending on the exchange rate when selling'
        data={data}
        series={CURRENCY_SERIES}
        xKey='label'
        yFormat='compact'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
