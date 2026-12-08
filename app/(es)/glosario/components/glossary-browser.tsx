'use client'

import { TermItem } from '@/app/(es)/glosario/components/term-item'
import { useGlossaryBrowser } from '@/app/(es)/glosario/hooks/use-glossary-browser'
import type { GlossaryBrowserProps } from '@/app/(es)/glosario/types'
import { SearchField } from '@/components/controls/search-field'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const GlossaryBrowser = ({ entries }: GlossaryBrowserProps) => {
  const { query, groups, letters, summary, isEmpty, onQueryChange, onClear } =
    useGlossaryBrowser(entries)

  return (
    <section aria-label='Términos del glosario' className='max-w-4xl'>
      <div className='sticky top-14 z-10 -mx-2 flex flex-col gap-3 bg-background/90 px-2 py-3 backdrop-blur lg:top-0'>
        <SearchField
          label='Buscar en el glosario'
          placeholder='Buscar un término o una palabra de su definición'
          value={query}
          onChange={onQueryChange}
        />
        <nav aria-label='Índice por letra'>
          <ul className='flex flex-wrap gap-1'>
            {letters.map((link) => (
              <li key={link.letter}>
                <a
                  href={link.href}
                  aria-disabled={!link.isActive}
                  tabIndex={link.isActive ? undefined : -1}
                  className={cn(
                    'inline-flex size-7 items-center justify-center rounded-full font-mono text-xs transition-colors',
                    link.isActive
                      ? 'text-foreground hover:bg-accent'
                      : 'pointer-events-none text-muted-foreground/40',
                  )}
                >
                  {link.letter}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p
        aria-live='polite'
        className='mt-2 px-5 font-mono text-xs text-muted-foreground tabular-nums'
      >
        {summary}
      </p>
      <div className='mt-4 flex flex-col gap-8'>
        {groups.map((group) => (
          <section
            key={group.letter}
            id={group.anchor}
            aria-label={`Letra ${group.letter}`}
            className='scroll-mt-36'
          >
            <h2 className='border-b px-5 pb-2 font-heading text-2xl font-semibold text-signal'>
              {group.letter}
            </h2>
            <dl className='mt-2 flex flex-col gap-1'>
              {group.terms.map((entry) => (
                <TermItem key={entry.id} entry={entry} />
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div
        hidden={!isEmpty}
        className='mt-6 rounded-3xl border border-dashed px-5 py-8 text-center'
      >
        <p className='text-sm text-muted-foreground'>
          Ningún término coincide con esa búsqueda.
        </p>
        <Button variant='outline' size='sm' className='mt-3' onClick={onClear}>
          Ver todos
        </Button>
      </div>
    </section>
  )
}
