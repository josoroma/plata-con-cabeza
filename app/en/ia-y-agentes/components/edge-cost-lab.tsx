'use client'

import {
  EDGE_CHART_LABEL,
  EDGE_SERIES,
  SOURCES,
} from '@/app/en/ia-y-agentes/constants'
import { useEdgeCostLab } from '@/app/en/ia-y-agentes/hooks/use-edge-cost-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const EdgeCostLab = () => {
  const lab = useEdgeCostLab()

  return (
    <FigureFrame
      kind='Lab'
      title='How much of the edge costs eat up'
      caption={
        <>
          A simplified model based on the Lopez-Lira and Tang strategy, which
          turned over about 190% of the portfolio each day: the daily cost is
          the round-trip cost multiplied by 1.9. The gross edge is an assumption
          you choose. The result for the year adds up the days without
          reinvesting and before taxes, so it does not reproduce the study’s
          cumulative return.
          <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
        </>
      }
    >
      <ControlGrid className='lg:grid-cols-3'>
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
      <div className='flex justify-end px-5 pb-2'>
        <Button variant='outline' size='sm' onClick={lab.onReset}>
          Reset
        </Button>
      </div>
      <BarsChart
        label={EDGE_CHART_LABEL}
        data={lab.bars}
        series={EDGE_SERIES}
        xKey='costo'
        yFormat='signed-percent'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
