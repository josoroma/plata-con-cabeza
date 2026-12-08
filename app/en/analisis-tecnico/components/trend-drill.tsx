'use client'

import { TREND_DRILL_CAPTION } from '@/app/en/analisis-tecnico/constants'
import { useTrendDrill } from '@/app/en/analisis-tecnico/hooks/use-trend-drill'
import { CandleChart } from '@/components/charts/candle-chart'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import { cn } from '@/lib/utils'

export const TrendDrill = () => {
  const drill = useTrendDrill()

  return (
    <FigureFrame
      kind='Practice'
      title='Bullish, bearish or sideways?'
      caption={TREND_DRILL_CAPTION}
    >
      <p className='px-5 pb-2 font-mono text-xs text-muted-foreground'>
        {drill.roundLabel}
      </p>
      <div className='px-1 pb-2 sm:px-2'>
        <CandleChart
          scenario={drill.scenario}
          label={drill.chartLabel}
          height={240}
        />
      </div>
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
              Next
            </Button>
          </>
        ) : (
          <p className='text-muted-foreground'>
            Find the highs and the lows of each leg and compare them with the
            ones before. The last few candles, on their own, do not decide.
          </p>
        )}
      </div>
      <StatRow stats={drill.stats} className='border-t sm:grid-cols-2' />
    </FigureFrame>
  )
}
