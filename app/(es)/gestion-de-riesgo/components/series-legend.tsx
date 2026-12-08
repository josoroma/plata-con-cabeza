import type { SeriesLegendProps } from '@/app/(es)/gestion-de-riesgo/types'
import { legendSwatch } from '@/app/(es)/gestion-de-riesgo/utils'

/** Names the lines and areas of a TrendChart or BarsChart figure. */
export const SeriesLegend = ({ items }: SeriesLegendProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pt-1 pb-3 text-xs text-muted-foreground'>
    {items.map((item) => (
      <li key={item.id} className='inline-flex items-center gap-1.5'>
        <span aria-hidden className={legendSwatch(item)} />
        {item.label}
      </li>
    ))}
  </ul>
)
