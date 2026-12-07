import type { TermProps } from '@/lib/glossary/types'
import { termHref } from '@/lib/glossary/utils'

/** A glossary term: dotted underline, definition on hover, link to /glosario. */
export const Term = ({ term, children }: TermProps) => (
  <a
    href={termHref(term)}
    title={term.definition}
    className='text-inherit underline decoration-muted-foreground/60 decoration-dotted underline-offset-4 hover:decoration-foreground'
  >
    {children ?? term.term}
  </a>
)
