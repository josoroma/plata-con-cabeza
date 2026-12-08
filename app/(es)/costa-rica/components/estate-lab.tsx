'use client'

import { ESTATE_SERIES, SOURCES } from '@/app/(es)/costa-rica/constants'
import { useEstateLab } from '@/app/(es)/costa-rica/hooks/use-estate-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EstateLab = () => {
  const { field, domicile, data, stats, reading } = useEstateLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='El impuesto sucesorio de Estados Unidos sobre un ETF'
      caption={
        <>
          Ilustración, no un cálculo para un caso real. Usa las tarifas de la
          sección 2001 del código tributario de Estados Unidos, de 18% a 40%, y
          un crédito de $13 000, que deja sin impuesto los primeros $60 000 de
          bienes situados en ese país.
          <Cite source={SOURCES.USC_2001} />
          <Cite source={SOURCES.IRS_SUCESIONES} /> Supone que el ETF es el único
          bien de la persona en Estados Unidos y no aplica deducciones ni
          tratados. Las acciones de sociedades estadounidenses cuentan como
          bienes situados allá; un ETF domiciliado en Irlanda, por lo general,
          no.
          <Cite source={SOURCES.USC_2104} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Confirme un caso real con
          un profesional tributario.
        </>
      }
    >
      <div className='flex flex-col gap-5 px-5 pb-4'>
        <ChoiceField
          label='Domicilio del ETF'
          options={domicile.options}
          value={domicile.value}
          onChange={domicile.onChange}
        />
        <SliderField
          label={field.label}
          display={field.display}
          value={field.value}
          min={field.min}
          max={field.max}
          step={field.step}
          onChange={field.onChange}
        />
      </div>
      <SeriesLegend series={ESTATE_SERIES} />
      <TrendChart
        label='Gráfico de líneas: impuesto sucesorio de Estados Unidos según el saldo, para un ETF domiciliado en Estados Unidos y para uno domiciliado en Irlanda'
        data={data}
        series={ESTATE_SERIES}
        xKey='saldo'
        xFormat='compact'
        yFormat='dollars'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
