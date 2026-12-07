import { CALLOUT_STYLES } from '@/lib/course/constants'
import type { CalloutProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

export const Callout = ({ tone = 'idea', title, children }: CalloutProps) => (
  <aside
    className={cn(
      'max-w-[68ch] rounded-3xl border px-5 py-4 text-[0.95rem] leading-7',
      CALLOUT_STYLES[tone].box,
    )}
  >
    <p
      className={cn(
        'mb-1 font-mono text-[11px] tracking-widest uppercase',
        CALLOUT_STYLES[tone].label,
      )}
    >
      {title}
    </p>
    <div className='text-foreground/90 [&>*+*]:mt-3'>{children}</div>
  </aside>
)
