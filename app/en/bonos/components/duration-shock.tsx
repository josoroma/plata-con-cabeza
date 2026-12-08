'use client'

import { SHOCK_SERIES, SOURCES } from '@/app/en/bonos/constants'
import { useDurationShock } from '@/app/en/bonos/hooks/use-duration-shock'
import { durationFacts } from '@/app/en/bonos/utils'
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
      kind='Simulator'
      title='The rate goes up: how much each maturity loses'
      caption={
        <>
          Bonds bought at par, with a coupon equal to the starting rate and two
          coupons a year. The rate changes all at once, so the coupons collected
          in the meantime are not counted. The starting values repeat 2022: the
          10-year Treasury bond yielded {facts.tenYearStart} on December 31,
          2021 and {facts.tenYearEnd} a year later.
          <Cite source={SOURCES.FRED_TREASURY} />
        </>
      }
    >
      <div className='flex flex-col gap-2 px-5 pb-4'>
        <p aria-hidden className='text-sm text-muted-foreground'>
          Bond maturity
        </p>
        <ChoiceField
          label='Bond maturity'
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
          Back to the 2022 rates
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
        Years the bond has left. The highlighted bar is the chosen maturity.
      </p>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
