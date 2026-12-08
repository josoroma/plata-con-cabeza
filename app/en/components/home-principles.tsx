import Link from 'next/link'

import { PRINCIPLES } from '@/app/en/constants'
import { REFERENCE_LINKS_EN } from '@/lib/course/constants'

export const HomePrinciples = () => (
  <section aria-labelledby='hecho-titulo'>
    <h2
      id='hecho-titulo'
      className='font-heading text-3xl font-semibold tracking-tight'
    >
      How it is made
    </h2>
    <dl className='mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2'>
      {PRINCIPLES.map((principle) => (
        <div key={principle.id} className='border-t pt-4'>
          <dt className='font-heading text-base font-semibold tracking-tight'>
            {principle.title}
          </dt>
          <dd className='mt-1.5 max-w-[52ch] text-sm leading-6 text-pretty text-muted-foreground'>
            {principle.text}
          </dd>
        </div>
      ))}
    </dl>
    <ul className='mt-10 grid gap-3 sm:grid-cols-2'>
      {REFERENCE_LINKS_EN.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className='flex flex-col gap-1 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-colors hover:bg-accent dark:ring-foreground/10'
          >
            <span className='font-medium'>{link.title}</span>
            <span className='text-sm text-muted-foreground'>
              {link.summary}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
)
