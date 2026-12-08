'use client'

import { ChartHeading } from '@/app/(es)/portafolio/components/chart-heading'
import { ReturnsNote } from '@/app/(es)/portafolio/components/returns-note'
import {
  DIAL_FALL_SERIES,
  DIAL_RETURN_SERIES,
  DIAL_SOURCES,
  FIRST_YEAR,
  LAST_YEAR,
} from '@/app/(es)/portafolio/constants'
import { useStockBondDial } from '@/app/(es)/portafolio/hooks/use-stock-bond-dial'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const StockBondDial = () => {
  const view = useStockBondDial()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='De solo bonos a solo acciones'
      caption={
        <ReturnsNote sources={DIAL_SOURCES}>
          Mezclas de un índice de acciones con bonos de EE. UU. (Bloomberg US
          Aggregate), rebalanceadas cada enero, de {FIRST_YEAR} a {LAST_YEAR}.
          La barra de color marca el reparto elegido.
        </ReturnsNote>
      }
    >
      <ControlGrid className='sm:items-end'>
        {view.fields.map((field) => (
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
        <ChoiceField
          label='Índice de acciones'
          options={view.equity.options}
          value={view.equity.value}
          onChange={view.equity.onChange}
        />
      </ControlGrid>
      <ChartHeading>
        Rendimiento anualizado según el peso de las acciones
      </ChartHeading>
      <BarsChart
        label={view.returnsLabel}
        data={view.returns}
        series={DIAL_RETURN_SERIES}
        xKey='mezcla'
        yFormat='percent'
        size='sm'
      />
      <ChartHeading>
        Peor año calendario según el peso de las acciones
      </ChartHeading>
      <BarsChart
        label={view.fallsLabel}
        data={view.falls}
        series={DIAL_FALL_SERIES}
        xKey='mezcla'
        yFormat='signed-percent'
        size='sm'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
