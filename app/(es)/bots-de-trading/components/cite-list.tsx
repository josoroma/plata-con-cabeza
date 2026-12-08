import type { CiteListProps } from '@/app/(es)/bots-de-trading/types'
import { Cite } from '@/components/lesson/cite'

/** A label and its citation chips, for table rows whose cells cannot hold a Cite. */
export const CiteList = ({ label, sources }: CiteListProps) => (
  <span className='mr-3 inline-block'>
    {label}
    {sources.map((source) => (
      <Cite key={source.id} source={source} />
    ))}
  </span>
)
