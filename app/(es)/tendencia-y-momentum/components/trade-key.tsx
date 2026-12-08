import type { TradeKeyProps } from '@/app/(es)/tendencia-y-momentum/types'
import { cn } from '@/lib/utils'

/** What the arrows on the breakout chart mean, for readers who cannot hover. */
export const TradeKey = ({ items }: TradeKeyProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pb-3 text-xs text-muted-foreground'>
    {items.map((item) => (
      <li key={item.id} className='inline-flex items-center gap-1.5'>
        <span aria-hidden className={cn('size-2 rounded-full', item.swatch)} />
        {item.label}
      </li>
    ))}
  </ul>
)
