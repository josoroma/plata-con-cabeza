import { Stat } from '@/components/controls/stat'
import type { StatRowProps } from '@/lib/controls/types'
import { cn } from '@/lib/utils'

export const StatRow = ({ stats, className }: StatRowProps) => (
  <dl
    aria-live='polite'
    className={cn(
      'grid grid-cols-2 gap-x-6 gap-y-4 px-5 py-4 sm:grid-cols-4',
      className,
    )}
  >
    {stats.map((stat) => (
      <Stat
        key={stat.id}
        label={stat.label}
        value={stat.value}
        hint={stat.hint}
        tone={stat.tone}
      />
    ))}
  </dl>
)
