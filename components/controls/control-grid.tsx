import type { ControlGridProps } from '@/lib/controls/types'
import { cn } from '@/lib/utils'

/** The grid of sliders at the top of a simulator. */
export const ControlGrid = ({ children, className }: ControlGridProps) => (
  <div
    className={cn('grid gap-x-8 gap-y-5 px-5 pb-4 sm:grid-cols-2', className)}
  >
    {children}
  </div>
)
