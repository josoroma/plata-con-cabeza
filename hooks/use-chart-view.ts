import { useLocale } from '@/hooks/use-locale'
import type { ChartViewOptions, TooltipEntry } from '@/lib/charts/types'
import { areaSeries, buildChartConfig, lineSeries } from '@/lib/charts/utils'
import { formatValue } from '@/lib/format/utils'

/** Formatters and series lists for the Recharts wrappers. */
export const useChartView = ({
  series,
  xKey,
  yFormat,
  xFormat,
}: ChartViewOptions) => {
  const locale = useLocale()
  const formatY = (value: number) => formatValue(value, yFormat, locale)

  const formatX = (value: number | string) =>
    typeof value === 'number' && xFormat
      ? formatValue(value, xFormat, locale)
      : String(value)

  const formatLabel = (_: unknown, entries: readonly TooltipEntry[]) =>
    formatX(entries[0]?.payload?.[xKey] ?? '')

  return {
    config: buildChartConfig(series),
    areas: areaSeries(series),
    lines: lineSeries(series),
    formatY,
    formatX,
    formatLabel,
  }
}
