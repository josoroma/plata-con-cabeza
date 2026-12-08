'use client'

import { SOURCES } from '@/app/(es)/ia-y-agentes/constants'
import { useCutoffDrill } from '@/app/(es)/ia-y-agentes/hooks/use-cutoff-drill'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const CutoffDrill = () => {
  const drill = useCutoffDrill()

  return (
    <FigureFrame
      kind='Práctica'
      title='¿Qué vale esta prueba?'
      caption={
        <>
          Casos inventados para practicar. Las cifras de las explicaciones
          vienen de los estudios citados en esta lección.
          <Cite source={SOURCES.LOPEZ_LIRA_TANG_ZHU} />
          <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
          <Cite source={SOURCES.MODELS_OVERVIEW} />
        </>
      }
    >
      <dl className='grid gap-x-6 gap-y-3 px-5 pb-4 text-sm leading-6 sm:grid-cols-2'>
        {drill.facts.map((fact) => (
          <div key={fact.id}>
            <dt className='text-xs text-muted-foreground'>{fact.label}</dt>
            <dd className='font-medium'>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className='grid gap-2 border-t px-5 py-4 sm:grid-cols-3'>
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
            {option.label}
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
            Compare primero la fecha de corte con el periodo de prueba. Después
            fíjese en qué lee el modelo y en si la prueba cobra costos.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
