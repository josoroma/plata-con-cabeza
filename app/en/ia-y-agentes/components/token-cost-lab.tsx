'use client'

import {
  SOURCES,
  TOKEN_CHART_LABEL,
  TOKEN_SERIES,
} from '@/app/en/ia-y-agentes/constants'
import { useTokenCostLab } from '@/app/en/ia-y-agentes/hooks/use-token-cost-lab'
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
      kind='Lab'
      title='What an agent that watches the market costs'
      caption={
        <>
          Assumptions: the values the controls start with,{' '}
          {lab.facts.tradingDays} trading days a month and API list prices,
          without taxes or web searches. With the cache, each run repeats a
          fixed part of {lab.facts.prefix} tokens (instructions, tools and
          project file) that is written {lab.facts.writes} times a day for one
          hour and read by the other runs. The colones use the dollar selling
          price at BCR and Banco Nacional on {lab.facts.rateDate},{' '}
          {lab.facts.rate}. It is an estimate: the real cost depends on how many
          tokens each run uses.
          <Cite source={SOURCES.API_PRICING} />
          <Cite source={SOURCES.LA_NACION_TIPO_DE_CAMBIO} />
        </>
      }
    >
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-4'>
        <div className='flex flex-wrap items-center gap-3'>
          <ChoiceField
            label='Model'
            options={lab.model.options}
            value={lab.model.value}
            onChange={lab.model.onChange}
          />
          <ChoiceField
            label='Prompt cache'
            options={lab.cache.options}
            value={lab.cache.value}
            onChange={lab.cache.onChange}
          />
        </div>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Reset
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
