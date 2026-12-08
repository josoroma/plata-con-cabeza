'use client'

import { SourceItem } from '@/app/(es)/fuentes/components/source-item'
import { useSourceBrowser } from '@/app/(es)/fuentes/hooks/use-source-browser'
import type { SourceBrowserProps } from '@/app/(es)/fuentes/types'
import { SearchField } from '@/components/controls/search-field'
import { SelectField } from '@/components/controls/select-field'
import { Button } from '@/components/ui/button'

export const SourceBrowser = ({ entries }: SourceBrowserProps) => {
  const {
    query,
    page,
    options,
    results,
    summary,
    isEmpty,
    onQueryChange,
    onPageChange,
    onClear,
  } = useSourceBrowser(entries)

  return (
    <section aria-label='Lista de fuentes' className='max-w-4xl'>
      <div className='sticky top-14 z-10 -mx-2 flex flex-col gap-2 bg-background/90 px-2 py-3 backdrop-blur sm:flex-row lg:top-0'>
        <SearchField
          label='Buscar en las fuentes'
          placeholder='Buscar por título, editor o tema'
          value={query}
          onChange={onQueryChange}
        />
        <SelectField
          label='Filtrar por lección'
          options={options}
          value={page}
          onChange={onPageChange}
        />
      </div>
      <p
        aria-live='polite'
        className='mt-2 px-5 font-mono text-xs text-muted-foreground tabular-nums'
      >
        {summary}
      </p>
      <ol className='mt-3 flex flex-col gap-1'>
        {results.map((entry) => (
          <SourceItem key={entry.id} entry={entry} />
        ))}
      </ol>
      <div
        hidden={!isEmpty}
        className='mt-6 rounded-3xl border border-dashed px-5 py-8 text-center'
      >
        <p className='text-sm text-muted-foreground'>
          Ninguna fuente coincide con esa búsqueda.
        </p>
        <Button variant='outline' size='sm' className='mt-3' onClick={onClear}>
          Ver todas
        </Button>
      </div>
    </section>
  )
}
