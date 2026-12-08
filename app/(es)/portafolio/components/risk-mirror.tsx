'use client'

import { useRiskMirror } from '@/app/(es)/portafolio/hooks/use-risk-mirror'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const RiskMirror = () => {
  const { questions, stats, text, hasAnswers, onReset } = useRiskMirror()

  return (
    <FigureFrame
      kind='Práctica'
      title='Un espejo de su relación con el riesgo'
      caption='Funciona como un espejo: devuelve lo que usted contestó y no es una recomendación de reparto ni de producto. Las respuestas no salen de esta página.'
    >
      <ol className='flex flex-col gap-5 px-5 pb-5'>
        {questions.map((question) => (
          <li key={question.id} className='flex flex-col gap-2.5'>
            <p className='text-sm leading-6 font-medium text-foreground'>
              {question.number}. {question.prompt}
            </p>
            <ul className='flex flex-wrap gap-2' aria-label={question.prompt}>
              {question.options.map((option) => (
                <li key={option.id}>
                  <button
                    type='button'
                    aria-pressed={option.isActive}
                    onClick={option.onSelect}
                    className={cn(
                      'rounded-full px-3 py-1 text-left text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                      option.isActive &&
                        'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
                    )}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <StatRow stats={stats} className='border-t sm:grid-cols-3' />
      <Reading>{text}</Reading>
      <div className='border-t px-5 py-3'>
        <Button
          variant='outline'
          size='sm'
          onClick={onReset}
          disabled={!hasAnswers}
        >
          Borrar las respuestas
        </Button>
      </div>
    </FigureFrame>
  )
}
