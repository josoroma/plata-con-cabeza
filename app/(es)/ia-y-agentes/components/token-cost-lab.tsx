'use client'

import {
  SOURCES,
  TOKEN_CHART_LABEL,
  TOKEN_SERIES,
} from '@/app/(es)/ia-y-agentes/constants'
import { useTokenCostLab } from '@/app/(es)/ia-y-agentes/hooks/use-token-cost-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const TokenCostLab = () => {
  const lab = useTokenCostLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuánto cuesta un agente que vigila el mercado'
      caption={
        <>
          Supuestos: los valores con que arrancan los controles,{' '}
          {lab.facts.tradingDays} días de bolsa al mes y precios de lista de la
          API, sin impuestos ni búsquedas web. Con caché, cada corrida repite
          una parte fija de {lab.facts.prefix} tokens (instrucciones,
          herramientas y archivo del proyecto) que se escribe {lab.facts.writes}{' '}
          veces al día por una hora y que las demás corridas leen. Los colones
          usan el precio de venta del dólar en el BCR y el Banco Nacional el{' '}
          {lab.facts.rateDate}, {lab.facts.rate}. Es una estimación: el costo
          real depende de cuántos tokens use cada corrida.
          <Cite source={SOURCES.API_PRICING} />
          <Cite source={SOURCES.LA_NACION_TIPO_DE_CAMBIO} />
        </>
      }
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <div className='flex flex-wrap items-center gap-3'>
          <ChoiceField
            label='Modelo'
            options={lab.model.options}
            value={lab.model.value}
            onChange={lab.model.onChange}
          />
          <ChoiceField
            label='Caché de instrucciones'
            options={lab.cache.options}
            value={lab.cache.value}
            onChange={lab.cache.onChange}
          />
        </div>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Volver al inicio
        </Button>
      </div>
      <ControlGrid>
        {lab.fields.map((field) => (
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
      <BarsChart
        label={TOKEN_CHART_LABEL}
        data={lab.bars}
        series={TOKEN_SERIES}
        xKey='modelo'
        yFormat='dollars-cents'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
