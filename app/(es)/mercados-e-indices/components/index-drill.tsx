'use client'

import { DRILL_SOURCES } from '@/app/(es)/mercados-e-indices/constants'
import { useIndexDrill } from '@/app/(es)/mercados-e-indices/hooks/use-index-drill'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const IndexDrill = () => {
  const drill = useIndexDrill()

  return (
    <FigureFrame
      kind='Práctica'
      title='¿Cuál de estos índices lo contiene?'
      caption={
        <>
          Clasificaciones y pesos según las fichas de los índices al 30 de
          noviembre de 2026 y la cartera del fondo SPY al 3 de diciembre de
          2026.
          {DRILL_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <div aria-live='polite' className='px-5 pb-4'>
        <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {drill.progress}
        </p>
        <p className='mt-1 font-heading text-xl font-semibold tracking-tight text-balance'>
          {drill.prompt}
        </p>
      </div>
      <div className='grid gap-2 border-t px-5 py-4 sm:grid-cols-2'>
        {drill.options.map((option) => (
          <button
            key={option.id}
            type='button'
            disabled={option.isDisabled}
            onClick={option.onSelect}
            className={cn(
              'rounded-2xl px-4 py-2.5 text-left text-sm ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
              OPTION_STYLES[option.state],
            )}
          >
            {option.name}
          </button>
        ))}
      </div>
      <div
        aria-live='polite'
        className='flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 border-t px-5 py-3 text-sm leading-6'
      >
        {drill.isAnswered ? (
          <>
            <p className='min-w-0 flex-1 text-muted-foreground'>
              {drill.feedback}
            </p>
            <Button size='sm' onClick={drill.onNext}>
              Siguiente
            </Button>
          </>
        ) : (
          <p className='text-muted-foreground'>
            Piense primero en el país y el tamaño de la empresa, y después en
            las reglas de cada índice.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
