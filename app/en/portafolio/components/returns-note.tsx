import type { ReturnsNoteProps } from '@/app/(es)/portafolio/types'
import { Cite } from '@/components/lesson/cite'

/** Caption for figures built on the yearly returns table. */
export const ReturnsNote = ({ children, sources }: ReturnsNoteProps) => (
  <>
    {children} Returns in dollars by calendar year, before costs and taxes. They
    describe the past and do not anticipate future results.
    {sources.map((source) => (
      <Cite key={source.id} source={source} />
    ))}
  </>
)
