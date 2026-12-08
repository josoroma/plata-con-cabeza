import { LinkSquare02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import type { SourceItemProps } from '@/app/(es)/fuentes/types'
import { pageLabel } from '@/app/(es)/fuentes/utils'
import { sourceDates } from '@/app/en/fuentes/utils'

export const SourceItem = ({ entry }: SourceItemProps) => (
  <li
    id={entry.id}
    className='scroll-mt-32 rounded-3xl px-5 py-4 ring-1 ring-transparent transition-colors target:bg-signal/8 target:ring-signal/30'
  >
    <p className='flex flex-wrap items-baseline gap-x-2 gap-y-1'>
      <span className='rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground'>
        {entry.short}
      </span>
      <a
        href={entry.url}
        target='_blank'
        rel='noreferrer'
        className='inline-flex items-baseline gap-1 font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground'
      >
        {entry.title}
        <HugeiconsIcon
          icon={LinkSquare02Icon}
          strokeWidth={2}
          aria-label='Opens in a new tab'
          className='size-3.5 shrink-0 self-center text-muted-foreground'
        />
      </a>
    </p>
    <p className='mt-1.5 text-sm leading-6 text-muted-foreground'>
      {entry.publisher}, {sourceDates(entry)}
      {entry.note ? ` ${entry.note}` : ''}
    </p>
    <ul className='mt-2 flex flex-wrap gap-1.5'>
      {entry.pages.map((link) => (
        <li key={link.slug}>
          <Link
            href={link.href}
            className='inline-flex rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground'
          >
            {pageLabel(link)}
          </Link>
        </li>
      ))}
    </ul>
  </li>
)
