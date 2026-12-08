import type { CiteListProps } from '@/app/(es)/costa-rica/types'
import { Cite } from '@/components/lesson/cite'

/** A short run of citation chips under a card, for text that has no sentence of its own to hang them on. */
export const CiteList = ({ sources, label = 'Sources' }: CiteListProps) => (
  <p className='text-xs text-muted-foreground'>
    {label}:
    {sources.map((source) => (
      <Cite key={source.id} source={source} />
    ))}
  </p>
)
