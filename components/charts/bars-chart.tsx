'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { useChartView } from '@/hooks/use-chart-view'
import {
  CHART_HEIGHTS,
  CHART_MARGIN,
  Y_AXIS_WIDTH,
} from '@/lib/charts/constants'
import type { BarsChartProps } from '@/lib/charts/types'
import { seriesColor } from '@/lib/charts/utils'
import { cn } from '@/lib/utils'

/** Bars by category: yearly returns, costs side by side, outcome counts. */
export const BarsChart = ({
  label,
  data,
  series,
  xKey,
  yFormat,
  xFormat,
  size = 'md',
  stacked = false,
}: BarsChartProps) => {
  const view = useChartView({ series, xKey, yFormat, xFormat })

  return (
    <div role='img' aria-label={label} className='px-2 pb-2'>
      <ChartContainer
        config={view.config}
        className={cn('aspect-auto w-full', CHART_HEIGHTS[size])}
      >
        <BarChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey={xKey}
            tickFormatter={view.formatX}
            tickLine={false}
            axisLine={false}
            minTickGap={16}
          />
          <YAxis
            tickFormatter={view.formatY}
            tickLine={false}
            axisLine={false}
            width={Y_AXIS_WIDTH}
          />
          <ReferenceLine y={0} stroke='var(--border)' />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                valueFormatter={view.formatY}
                labelFormatter={view.formatLabel}
              />
            }
          />
          {series.map((item) => (
            <Bar
              key={item.key}
              dataKey={item.key}
              stackId={stacked ? 'pila' : undefined}
              fill={seriesColor(item.key)}
              radius={3}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ChartContainer>
    </div>
  )
}
