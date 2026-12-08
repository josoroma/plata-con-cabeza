'use client'

import { LabSliders } from '@/app/en/costa-rica/components/lab-sliders'
import { FX_SERIES, SOURCES } from '@/app/en/costa-rica/constants'
import { useFxLab } from '@/app/en/costa-rica/hooks/use-fx-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FxLab = () => {
  const { start, fields, onReset, data, stats, reading } = useFxLab()

  return (
    <FigureFrame
      kind='Lab'
      title='An investment in dollars, measured in colones'
      caption={
        <>
          The bars are the Monex weighted average on each date: ₡696.76 on June
          21, 2022, ₡597.34 at the close of 2022, ₡523.46 at the close of 2023
          and ₡497.07 on January 2, 2026.
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} />
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2023} />
          <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} /> The exchange rate
          when selling starts at ₡442.68, the average for December 4, 2026.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> The return in
          dollars is an assumption, not a forecast. The calculation leaves out
          the bank counter’s spread, which on December 5, 2026 was at least
          ₡12.50 per dollar at the state banks.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} />
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Date you bought the dollars'
          options={start.options}
          value={start.value}
          onChange={start.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Bar chart: colones per dollar on Monex on four purchase dates, and the exchange rate chosen for selling'
        data={data}
        series={FX_SERIES}
        xKey='fecha'
        yFormat='price'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
