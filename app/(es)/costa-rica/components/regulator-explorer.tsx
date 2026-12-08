'use client'

import { CiteList } from '@/app/(es)/costa-rica/components/cite-list'
import { useRegulatorExplorer } from '@/app/(es)/costa-rica/hooks/use-regulator-explorer'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export const RegulatorExplorer = () => {
  const { chips, product, facts } = useRegulatorExplorer()

  return (
    <FigureFrame
      kind='Explorador'
      title='Quién supervisa lo que usted compra'
      caption='Escoja un producto para ver quién lo supervisa, qué pasa con su plata si la entidad quiebra y dónde verificarlo. Datos revisados el 6 de diciembre de 2026. Que una entidad esté supervisada no la protege de una caída del precio de lo que vende.'
    >
      <ul className='flex flex-wrap gap-1.5 px-5 pb-4'>
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type='button'
              aria-pressed={chip.isActive}
              onClick={chip.onSelect}
              className={cn(
                'rounded-full px-3 py-1 text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                chip.isActive &&
                  'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
              )}
            >
              {chip.name}
            </button>
          </li>
        ))}
      </ul>
      <div
        aria-live='polite'
        className='flex flex-col gap-4 border-t px-5 py-4 text-sm leading-6'
      >
        <div className='flex flex-wrap items-center gap-2'>
          <p className='font-heading text-lg font-semibold tracking-tight'>
            {product.name}
          </p>
          <Badge variant='outline'>{product.supervisor}</Badge>
        </div>
        <dl className='grid gap-4 sm:grid-cols-2'>
          {facts.map((fact) => (
            <div key={fact.id}>
              <dt className='font-medium'>{fact.label}</dt>
              <dd className='text-muted-foreground'>{fact.text}</dd>
            </div>
          ))}
        </dl>
        <p>
          <a
            href={product.verifyUrl}
            target='_blank'
            rel='noreferrer'
            className='font-medium text-signal underline-offset-4 hover:underline'
          >
            {product.verifyLabel}
          </a>
        </p>
        <CiteList sources={product.sources} />
      </div>
    </FigureFrame>
  )
}
