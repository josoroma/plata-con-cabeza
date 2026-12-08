import Link from 'next/link'

import type { TermItemProps } from '@/app/(es)/glosario/types'

export const TermItem = ({ entry }: TermItemProps) => (
  <div
    id={entry.id}
    className='scroll-mt-40 rounded-3xl px-5 py-4 ring-1 ring-transparent transition-colors target:bg-signal/8 target:ring-signal/30'
  >
    <dt className='font-heading text-base font-semibold tracking-tight'>
      {entry.term}
    </dt>
    <dd className='mt-1 max-w-[70ch] text-[0.95rem] leading-7 text-pretty text-foreground/85'>
      {entry.definition}
    </dd>
    <dd className='mt-2 flex flex-wrap gap-1.5'>
      {entry.pages.map((link) => (
        <Link
          key={link.slug}
          href={link.href}
          className='inline-flex rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground'
        >
          {link.number ? `Lección ${link.number}` : link.title}
        </Link>
      ))}
    </dd>
  </div>
)
