'use client'

import { SHEET_FUND } from '@/app/en/etfs/constants'
import { useSheetDrill } from '@/app/en/etfs/hooks/use-sheet-drill'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const SheetDrill = () => {
  const drill = useSheetDrill()

  return (
    <FigureFrame
      kind='Practice'
      title='Read the fact sheet'
      caption={SHEET_FUND.disclaimer}
    >
      <div className='border-t px-5 py-3'>
        <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          Fund fact sheet · {SHEET_FUND.ticker}
        </p>
        <p className='mt-1 font-heading text-base font-semibold tracking-tight'>
          {SHEET_FUND.name}
        </p>
      </div>
      <p className='border-t px-5 py-3 text-sm font-medium'>{drill.prompt}</p>
      <div className='grid gap-2 px-5 pb-4 sm:grid-cols-2'>
        {drill.options.map((option) => (
          <button
            key={option.id}
            type='button'
            disabled={option.isDisabled}
            onClick={option.onSelect}
            className={cn(
              'flex flex-col rounded-2xl px-4 py-2.5 text-left text-sm ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
              OPTION_STYLES[option.state],
            )}
          >
            <span className='text-xs text-muted-foreground'>
              {option.label}
            </span>
            <span className='font-medium'>{option.value}</span>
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
            Pick the line on the fact sheet that answers the question.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
