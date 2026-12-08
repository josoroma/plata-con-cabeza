'use client'

import { SUPPLY_SERIES } from '@/app/en/bitcoin-y-cripto/constants'
import { useSupplyExplorer } from '@/app/en/bitcoin-y-cripto/hooks/use-supply-explorer'
import { TrendChart } from '@/components/charts/trend-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const SupplyExplorer = () => {
  const { fields, data, reference, stats, reading } = useSupplyExplorer()

  return (
    <FigureFrame kind='Simulator' title='Issuance, year by year'>
      <ControlGrid className='sm:grid-cols-1'>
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
      <TrendChart
        label='Millions of bitcoins issued by year, from 2009 to 2060, under the issuance rule'
        data={data}
        series={SUPPLY_SERIES}
        xKey='year'
        yFormat='decimal'
        reference={reference}
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
