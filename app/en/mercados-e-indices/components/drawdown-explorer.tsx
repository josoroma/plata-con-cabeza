'use client'

import { useDrawdownExplorer } from '@/app/en/mercados-e-indices/hooks/use-drawdown-explorer'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DrawdownExplorer = () => {
  const view = useDrawdownExplorer()

  return (
    <FigureFrame
      kind='Chart'
      title='How far below its high each year closed'
      caption={
        <>
          Each bar measures the distance between that year’s close and the
          highest year-end close up to then. Our own calculation from
          calendar-year returns; between one year-end close and the next, the
          index may have fallen further.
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
        yFormat='percent'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
