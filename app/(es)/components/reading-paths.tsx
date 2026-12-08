import Link from 'next/link'

import { pathViews } from '@/app/(es)/utils'
import { Reveal } from '@/components/lesson/reveal'

export const ReadingPaths = () => (
  <section aria-labelledby='rutas-titulo'>
    <h2
      id='rutas-titulo'
      className='font-heading text-3xl font-semibold tracking-tight'
    >
      Por dónde empezar
    </h2>
    <ul className='mt-8 grid gap-3 md:grid-cols-2'>
      {pathViews().map((path) => (
        <li key={path.id}>
          <Reveal className='flex h-full flex-col gap-3 rounded-3xl bg-card px-5 py-5 ring-1 ring-foreground/5 dark:ring-foreground/10'>
            <h3 className='font-heading text-lg font-semibold tracking-tight'>
              {path.title}
            </h3>
            <p className='text-sm leading-6 text-pretty text-muted-foreground'>
              {path.text}
            </p>
            <ol className='mt-auto flex flex-wrap gap-1.5 pt-1'>
              {path.steps.map((step) => (
                <li key={step.slug}>
                  <Link
                    href={step.href}
                    className='inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors hover:bg-accent'
                  >
                    <span className='font-mono text-signal tabular-nums'>
                      {step.number}
                    </span>
                    {step.title}
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
)
