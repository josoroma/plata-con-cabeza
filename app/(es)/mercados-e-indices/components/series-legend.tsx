import type { SeriesLegendProps } from '@/app/(es)/mercados-e-indices/types'
import { cn } from '@/lib/utils'

/** Names the lines of a chart that draws more than one series. */
export const SeriesLegend = ({ items }: SeriesLegendProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pb-2 text-xs text-muted-foreground'>
    {items.map((item) => (
      <li key={item.id} className='inline-flex items-center gap-1.5'>
        <span
          aria-hidden
          className={cn('h-0.5 w-4 rounded-full', item.swatch)}
        />
        {item.label}
      </li>
    ))}
  </ul>
)
