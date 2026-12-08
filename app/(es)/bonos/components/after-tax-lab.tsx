'use client'

import { AFTER_TAX_SERIES, SOURCES } from '@/app/(es)/bonos/constants'
import { useAfterTaxLab } from '@/app/(es)/bonos/hooks/use-after-tax-lab'
import { menuFacts } from '@/app/(es)/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const AfterTaxLab = () => {
  const {
    fields,
    onReset,
    scenario,
    scenarioNote,
    bars,
    label,
    stats,
    reading,
  } = useAfterTaxLab()
  const facts = menuFacts()

  return (
    <FigureFrame
      kind='Simulador'
      title='CDP en dólares o letra del Tesoro, después de impuestos y costos'
      caption={
        <>
          Ilustración con interés simple, sin reinvertir y sin comisiones del
          corredor. Tasas iniciales: CDP en dólares a 3 meses, promedio de
          setiembre de 2026 ({facts.cdpShort}),
          <Cite source={SOURCES.BCCR_IMCE} /> y letra del Tesoro a 3 meses al{' '}
          {facts.billDate} ({facts.bill}).
          <Cite source={SOURCES.FRED_TREASURY} /> La retención de{' '}
          {facts.withholding} sale de la Ley 9635.
          <Cite source={SOURCES.LEY_9635} /> El costo de invertir afuera es un
          supuesto: con un tarifario bancario de 2024, enviar {facts.wireAmount}{' '}
          y recibirlos de vuelta costaba {facts.wireCost}, sin contar lo que
          cobran los bancos intermediarios.
          <Cite source={SOURCES.WISE_BNCR} /> La cifra no muestra quién le debe
          ni si puede salir antes del plazo, y las dos opciones dejan dólares:
          si sus gastos son en colones, el tipo de cambio pesa igual en ambas.
          Del 2 de enero al 2 de diciembre de 2026, el dólar bajó{' '}
          {facts.dollarFall} frente al colón.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} />
        </>
      }
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p aria-hidden className='text-sm text-muted-foreground'>
          Impuesto en Costa Rica sobre los intereses de afuera
        </p>
        <ChoiceField
          label='Impuesto en Costa Rica sobre los intereses de afuera'
          options={scenario.options}
          value={scenario.value}
          onChange={scenario.onChange}
        />
        <p
          aria-live='polite'
          className='text-xs leading-5 text-muted-foreground'
        >
          {scenarioNote}
        </p>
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
          Volver al inicio
        </Button>
      </div>
      <BarsChart
        label={label}
        data={bars}
        series={AFTER_TAX_SERIES}
        xKey='option'
        yFormat='dollars-cents'
      />
      <SeriesLegend series={AFTER_TAX_SERIES} />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
