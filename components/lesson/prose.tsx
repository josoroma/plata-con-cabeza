import type { ProseProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

/** Long-form text: sets measure, rhythm and link style. */
export const Prose = ({ children, className }: ProseProps) => (
  <div className={cn('prose-lesson', className)}>{children}</div>
)
