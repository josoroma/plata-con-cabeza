'use client'

import { Pie, PieChart } from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { useDonutChart } from '@/hooks/use-donut-chart'
import type { DonutChartProps } from '@/lib/charts/types'

/** Shares of a whole: a portfolio split, an index by country. */
export const DonutChart = ({ label, slices, format }: DonutChartProps) => {
  const view = useDonutChart({ slices, format })

  return (
    <div
      role='img'
      aria-label={label}
      className='flex flex-col items-center gap-4 px-5 pb-4 sm:flex-row'
    >
      <ChartContainer
        config={view.config}
        className='aspect-square h-48 shrink-0'
      >
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                hideLabel
                nameKey='id'
                valueFormatter={view.formatValue}
              />
            }
          />
          <Pie
            data={view.data}
            dataKey='value'
            nameKey='id'
            innerRadius='58%'
            outerRadius='92%'
            paddingAngle={1.5}
            strokeWidth={0}
            isAnimationActive={false}
          />
        </PieChart>
      </ChartContainer>
      <ul className='grid w-full gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2'>
        {view.legend.map((item) => (
          <li key={item.id} className='flex items-center gap-2'>
            <span
              aria-hidden
              className='size-2.5 shrink-0 rounded-[3px]'
              style={{ background: item.fill }}
            />
            <span className='flex-1 text-muted-foreground'>{item.label}</span>
            <span className='font-mono tabular-nums'>{item.display}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
