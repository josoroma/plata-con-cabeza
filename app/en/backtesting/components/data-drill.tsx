'use client'

import { useDataDrill } from '@/app/en/backtesting/hooks/use-data-drill'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const DataDrill = () => {
  const drill = useDataDrill()

  return (
    <FigureFrame
      kind='Practice'
      title='What is wrong with the data in this test?'
      caption='The cases are invented for the exercise. Some have more than one problem; the answer is the main one.'
    >
      <blockquote className='mx-5 mb-4 rounded-2xl bg-muted px-4 py-3 text-sm leading-6'>
        {drill.text}
      </blockquote>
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
              Next case
            </Button>
          </>
        ) : (
          <p className='text-muted-foreground'>
            Ask yourself what the market knew at that moment and what the test
            knows.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-3' />
    </FigureFrame>
  )
}
