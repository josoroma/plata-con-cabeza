'use client'

import { HORIZON_SERIES, SOURCES } from '@/app/en/fundamentos/constants'
import { useHorizonLab } from '@/app/en/fundamentos/hooks/use-horizon-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SeriesLegend } from '@/components/charts/series-legend'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const HorizonLab = () => {
  const { value, options, onChange, data, stats, reading, label, period } =
    useHorizonLab()

  return (
    <FigureFrame
      kind='Lab'
      title='The worst and the best result by number of years'
      caption={
        <>
          Compound annual return in dollars, before costs and taxes, of every
          run of consecutive calendar years from {period}. Stocks include
          reinvested dividends. The periods overlap and these are past results:
          they do not predict the ones to come.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.MSCI_WORLD} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </>
      }
    >
      <ControlGrid>
        <ChoiceField
          label='Asset'
          options={options}
          value={value}
          onChange={onChange}
        />
      </ControlGrid>
      <SeriesLegend series={HORIZON_SERIES} />
      <BarsChart
        label={label}
        data={data}
        series={HORIZON_SERIES}
        xKey='window'
        yFormat='percent'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
