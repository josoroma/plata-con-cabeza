'use client'

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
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
  DASH_PATTERN,
  Y_AXIS_WIDTH,
} from '@/lib/charts/constants'
import type { TrendChartProps } from '@/lib/charts/types'
import { seriesColor } from '@/lib/charts/utils'
import { cn } from '@/lib/utils'

/** Lines and areas over a shared x axis: growth curves, yields, price paths. */
export const TrendChart = ({
  label,
  data,
  series,
  xKey,
  yFormat,
  xFormat,
  size = 'md',
  logScale = false,
  fitY = false,
  reference,
}: TrendChartProps) => {
  const view = useChartView({ series, xKey, yFormat, xFormat })

  return (
    <div role='img' aria-label={label} className='px-2 pb-2'>
      <ChartContainer
        config={view.config}
        className={cn('aspect-auto w-full', CHART_HEIGHTS[size])}
      >
        <ComposedChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey={xKey}
            tickFormatter={view.formatX}
            tickLine={false}
            axisLine={false}
            minTickGap={28}
          />
          <YAxis
            tickFormatter={view.formatY}
            tickLine={false}
            axisLine={false}
            width={Y_AXIS_WIDTH}
            scale={logScale ? 'log' : 'auto'}
            domain={logScale || fitY ? ['auto', 'auto'] : [0, 'auto']}
            allowDataOverflow={logScale}
          />
          {reference !== undefined && (
            <ReferenceLine
              y={reference}
              stroke='var(--muted-foreground)'
              strokeDasharray={DASH_PATTERN}
              strokeOpacity={0.6}
            />
          )}
          <ChartTooltip
            content={
              <ChartTooltipContent
                indicator='line'
                valueFormatter={view.formatY}
                labelFormatter={view.formatLabel}
              />
            }
          />
          {view.areas.map((item) => (
            <Area
              key={item.key}
              dataKey={item.key}
              type='monotone'
              stroke={seriesColor(item.key)}
              fill={seriesColor(item.key)}
              fillOpacity={0.12}
              strokeWidth={2}
              isAnimationActive={false}
            />
          ))}
          {view.lines.map((item) => (
            <Line
              key={item.key}
              dataKey={item.key}
              type='monotone'
              stroke={seriesColor(item.key)}
              strokeWidth={2}
              strokeDasharray={item.dashed ? DASH_PATTERN : undefined}
              dot={false}
              connectNulls
              isAnimationActive={false}
            />
          ))}
        </ComposedChart>
      </ChartContainer>
    </div>
  )
}
