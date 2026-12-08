'use client'

import { useLocale } from '@/hooks/use-locale'
import type { TermProps } from '@/lib/glossary/types'
import { termHref } from '@/lib/glossary/utils'

/** A glossary term: dotted underline, definition on hover, link to the glossary. */
export const Term = ({ term, children }: TermProps) => {
  const locale = useLocale()

  return (
    <a
      href={termHref(term, locale)}
      title={term.definition}
      className='text-inherit underline decoration-muted-foreground/60 decoration-dotted underline-offset-4 hover:decoration-foreground'
    >
      {children ?? term.term}
    </a>
  )
}
