import { useLocale } from '@/hooks/use-locale'
import type { DonutChartProps } from '@/lib/charts/types'
import { donutConfig, donutData } from '@/lib/charts/utils'
import { formatValue as formatByName } from '@/lib/format/utils'

export const useDonutChart = ({
  slices,
  format,
}: Pick<DonutChartProps, 'slices' | 'format'>) => {
  const locale = useLocale()
  const data = donutData(slices)
  const formatValue = (value: number) => formatByName(value, format, locale)

  return {
    config: donutConfig(slices),
    data,
    formatValue,
    legend: data.map((slice) => ({
      ...slice,
      display: formatValue(slice.value),
    })),
  }
}
