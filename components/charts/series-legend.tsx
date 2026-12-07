import { SERIES_SWATCH } from '@/lib/charts/constants'
import type { SeriesLegendProps } from '@/lib/charts/types'
import { cn } from '@/lib/utils'

/** Names the series of a TrendChart or BarsChart, in the colours it draws. */
export const SeriesLegend = ({ series }: SeriesLegendProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pb-2 text-xs text-muted-foreground'>
    {series.map((item) => (
      <li key={item.key} className='inline-flex items-center gap-1.5'>
        <span
          aria-hidden
          className={cn('h-1 w-4 rounded-full', SERIES_SWATCH[item.color])}
        />
        {item.label}
      </li>
    ))}
  </ul>
)
