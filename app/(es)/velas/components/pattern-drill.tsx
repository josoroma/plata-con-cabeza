'use client'

import { usePatternDrill } from '@/app/(es)/velas/hooks/use-pattern-drill'
import { CandleChart } from '@/components/charts/candle-chart'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const PatternDrill = () => {
  const drill = usePatternDrill()

  return (
    <FigureFrame
      kind='Práctica'
      title='¿Qué patrón forman las velas resaltadas?'
    >
      <div className='px-1 pb-2 sm:px-2'>
        <CandleChart
          scenario={drill.scenario}
          label='Gráfico de velas con un patrón resaltado, sin nombre'
          height={240}
        />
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
            Fíjese primero en la tendencia que traía el precio y después en la
            forma de las velas de color pleno.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
