'use client'

import { useVerdictDrill } from '@/app/(es)/bitcoin-y-cripto/hooks/use-verdict-drill'
import type { VerdictDrillProps } from '@/app/(es)/bitcoin-y-cripto/types'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** Practice rounds answered with one of two buttons. */
export const VerdictDrill = ({
  kind,
  title,
  rounds,
  yesLabel,
  noLabel,
}: VerdictDrillProps) => {
  const drill = useVerdictDrill(rounds)

  return (
    <FigureFrame
      kind={kind}
      title={title}
      caption={
        <span className='flex justify-between gap-4'>
          <span>{drill.progress}</span>
          <span>Aciertos: {drill.score}</span>
        </span>
      }
    >
      <div className='flex flex-col gap-4 px-5 pb-5'>
        <p className='text-sm leading-6 text-foreground'>
          {drill.round.prompt}
        </p>
        {drill.round.lines.length > 0 && (
          <div className='flex flex-col gap-1.5 overflow-x-auto rounded-2xl bg-muted/50 p-4 font-mono text-xs whitespace-nowrap text-foreground'>
            {drill.round.lines.map((line, index) => (
              <span key={`${drill.round.id}-${index}`}>{line}</span>
            ))}
          </div>
        )}
        <div className='flex flex-wrap gap-2'>
          <Button
            variant='outline'
            size='sm'
            disabled={drill.isAnswered}
            onClick={drill.onYes}
          >
            {yesLabel}
          </Button>
          <Button
            variant='outline'
            size='sm'
            disabled={drill.isAnswered}
            onClick={drill.onNo}
          >
            {noLabel}
          </Button>
          {drill.isAnswered && (
            <Button size='sm' onClick={drill.onNext}>
              Siguiente
            </Button>
          )}
        </div>
        <p aria-live='polite' className='min-h-12 text-sm leading-6'>
          {drill.feedback && (
            <>
              <strong
                className={cn(
                  'font-medium',
                  drill.feedback.isCorrect ? 'text-bull' : 'text-bear',
                )}
              >
                {drill.feedback.isCorrect ? 'Correcto.' : 'No es así.'}
              </strong>{' '}
              <span className='text-muted-foreground'>
                {drill.feedback.text}
              </span>
            </>
          )}
        </p>
      </div>
    </FigureFrame>
  )
}
