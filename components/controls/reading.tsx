import type { ReadingProps } from '@/lib/controls/types'

/** The sentence under a simulator that says what the numbers mean. */
export const Reading = ({ children }: ReadingProps) => (
  <p
    aria-live='polite'
    className='border-t px-5 py-3.5 text-sm leading-6 text-muted-foreground'
  >
    {children}
  </p>
)
