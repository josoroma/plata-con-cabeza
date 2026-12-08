'use client'

import { useLocale } from '@/hooks/use-locale'
import type { CiteProps } from '@/lib/sources/types'
import { citeHref, citeLabel } from '@/lib/sources/utils'

/**
 * An inline pointer to a source: short name and year, linked to the sources
 * page of the reader's edition. Inline-block so a run of chips can wrap
 * between chips on a narrow screen.
 */
export const Cite = ({ source }: CiteProps) => {
  const locale = useLocale()

  return (
    <sup className='ml-0.5 inline-block whitespace-nowrap'>
      <a
        href={citeHref(source, locale)}
        title={source.title}
        className='rounded-md bg-muted px-1 py-0.5 font-mono text-[10px] text-muted-foreground no-underline transition-colors hover:text-foreground'
      >
        {citeLabel(source)}
      </a>
    </sup>
  )
}
