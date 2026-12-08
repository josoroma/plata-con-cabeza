'use client'

import { AFTER_TAX_SERIES, SOURCES } from '@/app/en/bonos/constants'
import { useAfterTaxLab } from '@/app/en/bonos/hooks/use-after-tax-lab'
import { menuFacts } from '@/app/en/bonos/utils'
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
      kind='Simulator'
      title='Dollar CDP or Treasury bill, after taxes and costs'
      caption={
        <>
          An illustration with simple interest, no reinvestment and no broker
          commissions. Starting rates: 3-month dollar CDP, September 2026
          average ({facts.cdpShort}),
          <Cite source={SOURCES.BCCR_IMCE} /> and 3-month Treasury bill as of{' '}
          {facts.billDate} ({facts.bill}).
          <Cite source={SOURCES.FRED_TREASURY} /> The {facts.withholding}{' '}
          withholding comes from Ley 9635.
          <Cite source={SOURCES.LEY_9635} /> The cost of investing abroad is an
          assumption: with a 2024 bank tariff, sending {facts.wireAmount} and
          receiving it back cost {facts.wireCost}, not counting what
          intermediary banks charge.
          <Cite source={SOURCES.WISE_BNCR} /> The figure does not show who owes
          you or whether you can get out before the term, and both options leave
          you with dollars: if your expenses are in colones, the exchange rate
          weighs the same on both. From January 2 to December 2, 2026, the
          dollar fell {facts.dollarFall} against the colón.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} />
        </>
      }
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p aria-hidden className='text-sm text-muted-foreground'>
          Costa Rican tax on interest from abroad
        </p>
        <ChoiceField
          label='Costa Rican tax on interest from abroad'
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
          Reset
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
