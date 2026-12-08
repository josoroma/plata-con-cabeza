'use client'

import { CURVE_SERIES, SOURCES } from '@/app/en/bonos/constants'
import { useCurveExplorer } from '@/app/en/bonos/hooks/use-curve-explorer'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CurveExplorer = () => {
  const { choice, data, reference, label, stats, reading } = useCurveExplorer()

  return (
    <FigureFrame
      kind='Lab'
      title='The US Treasury curve, from 2021 to 2026'
      caption={
        <>
          Yearly yield of Treasury bills and bonds at the end of each year and
          on December 3, 2026, at constant maturity.
          <Cite source={SOURCES.FRED_TREASURY} /> The dotted line is the top of
          the range the Federal Reserve had set that day.
          <Cite source={SOURCES.FED_OPEN_MARKET} />
        </>
      }
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Date of the curve'
          options={choice.options}
          value={choice.value}
          onChange={choice.onChange}
        />
      </div>
      <TrendChart
        label={label}
        data={data}
        series={CURVE_SERIES}
        xKey='maturity'
        yFormat='percent-fine'
        reference={reference}
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
