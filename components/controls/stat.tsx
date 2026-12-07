import { STAT_TONES } from '@/lib/controls/constants'
import type { StatProps } from '@/lib/controls/types'
import { cn } from '@/lib/utils'

/** One headline number with a caption. */
export const Stat = ({ label, value, hint, tone = 'default' }: StatProps) => (
  <div>
    <dt className='text-xs text-muted-foreground'>{label}</dt>
    <dd
      className={cn(
        'mt-0.5 font-heading text-2xl font-semibold tracking-tight tabular-nums',
        STAT_TONES[tone],
      )}
    >
      {value}
    </dd>
    {hint && <dd className='text-xs text-muted-foreground'>{hint}</dd>}
  </div>
)
