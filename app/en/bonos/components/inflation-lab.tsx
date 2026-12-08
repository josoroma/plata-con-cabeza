'use client'

import { SOURCES } from '@/app/en/bonos/constants'
import { useInflationLab } from '@/app/en/bonos/hooks/use-inflation-lab'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const InflationLab = () => {
  const { fields, onReset, stats, reading } = useInflationLab()

  return (
    <FigureFrame
      kind='Lab'
      title='TIPS or ordinary bond: inflation decides'
      caption={
        <>
          10-year Treasury yields as of December 3, 2026, before tax, for
          someone who holds the bond to maturity.
          <Cite source={SOURCES.FRED_TREASURY} />
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} /> The TIPS is
          approximated as its real rate plus inflation. The inflation figure is
          your assumption, not a forecast.
        </>
      }
    >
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
        <Button
          variant='outline'
          size='sm'
          className='self-end justify-self-start'
          onClick={onReset}
        >
          Reset
        </Button>
      </ControlGrid>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
