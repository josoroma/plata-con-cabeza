'use client'

import { useActivityDrill } from '@/app/en/fundamentos/hooks/use-activity-drill'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const ActivityDrill = () => {
  const drill = useActivityDrill()

  return (
    <FigureFrame kind='Practice' title='Investment, trading or bet?'>
      <div aria-live='polite' className='px-5 pb-4'>
        <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {drill.progress}
        </p>
        <p className='mt-2 max-w-[68ch] text-[0.95rem] leading-7'>
          {drill.text}
        </p>
      </div>
      <div className='grid gap-2 border-t px-5 py-4 sm:grid-cols-3'>
        {drill.choices.map((choice) => (
          <button
            key={choice.id}
            type='button'
            disabled={choice.isDisabled}
            onClick={choice.onSelect}
            className={cn(
              'rounded-2xl px-4 py-2.5 text-left text-sm ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
              OPTION_STYLES[choice.state],
            )}
          >
            {choice.label}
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
              Next
            </Button>
          </>
        ) : (
          <p className='text-muted-foreground'>
            Ask yourself where the gain would come from, how long the person is
            going to wait and what happens if it goes wrong.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
