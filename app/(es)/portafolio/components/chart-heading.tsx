import type { ChartHeadingProps } from '@/app/(es)/portafolio/types'

/** Small title over one of several charts inside the same figure. */
export const ChartHeading = ({ children }: ChartHeadingProps) => (
  <p className='px-5 pt-3 pb-1 text-xs font-medium text-muted-foreground'>
    {children}
  </p>
)
