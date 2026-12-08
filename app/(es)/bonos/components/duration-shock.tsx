'use client'

import { SHOCK_SERIES, SOURCES } from '@/app/(es)/bonos/constants'
import { useDurationShock } from '@/app/(es)/bonos/hooks/use-duration-shock'
import { durationFacts } from '@/app/(es)/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const DurationShock = () => {
  const { fields, onReset, maturity, bars, label, stats, reading } =
    useDurationShock()
  const facts = durationFacts()

  return (
    <FigureFrame
      kind='Simulador'
      title='Sube la tasa: cuánto pierde cada plazo'
      caption={
        <>
          Bonos comprados a la par, con cupón igual a la tasa inicial y dos
          cupones al año. El cambio de tasa ocurre de un solo golpe, así que no
          cuenta los cupones que se cobran mientras tanto. Los valores iniciales
          repiten 2022: el bono del Tesoro a 10 años rendía {facts.tenYearStart}{' '}
          el 31 de diciembre de 2021 y {facts.tenYearEnd} un año después.
          <Cite source={SOURCES.FRED_TREASURY} />
        </>
      }
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p aria-hidden className='text-sm text-muted-foreground'>
          Plazo del bono
        </p>
        <ChoiceField
          label='Plazo del bono'
          options={maturity.options}
          value={maturity.value}
          onChange={maturity.onChange}
        />
      </div>
      <ControlGrid>
        {fields.map((field) => (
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
      <div className='px-5 pb-3'>
        <Button variant='outline' size='sm' onClick={onReset}>
          Volver a las tasas de 2022
        </Button>
      </div>
      <BarsChart
        label={label}
        data={bars}
        series={SHOCK_SERIES}
        xKey='maturity'
        yFormat='percent'
      />
      <p className='px-5 pb-3 text-xs text-muted-foreground'>
        Años que le faltan al bono. La barra resaltada es el plazo elegido.
      </p>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
