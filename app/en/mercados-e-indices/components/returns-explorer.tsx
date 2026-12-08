'use client'

import { useReturnsExplorer } from '@/app/en/mercados-e-indices/hooks/use-returns-explorer'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const ReturnsExplorer = () => {
  const view = useReturnsExplorer()

  return (
    <FigureFrame
      kind='Chart'
      title='Return in each calendar year'
      caption={
        <>
          Returns in dollars, not adjusted for inflation. They describe the past
          and do not predict future results.
          {view.sources.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Index'
          options={view.choice.options}
          value={view.choice.value}
          onChange={view.choice.onChange}
        />
      </div>
      <BarsChart
        label={view.label}
        data={view.data}
        series={view.series}
        xKey='year'
        yFormat='signed-percent'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
