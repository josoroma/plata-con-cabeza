import type { ChartLegendProps } from '@/lib/charts/types'
import { buildLegend } from '@/lib/charts/utils'

export const ChartLegend = ({ scenario }: ChartLegendProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pt-1 pb-3 text-xs text-muted-foreground empty:hidden'>
    {buildLegend(scenario).map((item) => (
      <li key={item.id} className='inline-flex items-center gap-1.5'>
        <span aria-hidden className={item.swatch} />
        {item.label}
      </li>
    ))}
  </ul>
)
