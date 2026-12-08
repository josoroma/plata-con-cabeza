import type { MarkerKeyProps } from '@/app/(es)/reversion-y-pares/types'
import { cn } from '@/lib/utils'

/** What the arrows on a trade chart mean, for readers who cannot hover. */
export const MarkerKey = ({ items }: MarkerKeyProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-5 pb-3 text-xs text-muted-foreground'>
    {items.map((item) => (
      <li key={item.id} className='inline-flex items-center gap-1.5'>
        <span aria-hidden className={cn('size-2 rounded-full', item.swatch)} />
        {item.label}
      </li>
    ))}
  </ul>
)
