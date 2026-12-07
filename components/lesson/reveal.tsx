import type { RevealProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

/**
 * Fades its children in: on page load for headers, as they scroll into view
 * for everything else. Pure CSS (see globals.css), so the content is already
 * in place before JavaScript runs and for readers who ask for less motion.
 */
export const Reveal = ({
  children,
  trigger = 'scroll',
  className,
}: RevealProps) => (
  <div
    className={cn(
      trigger === 'load' ? 'reveal-on-load' : 'reveal-on-scroll',
      className,
    )}
  >
    {children}
  </div>
)
