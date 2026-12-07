'use client'

import { useCandleChart } from '@/hooks/use-candle-chart'
import type { CandleChartProps } from '@/lib/charts/types'
import { cn } from '@/lib/utils'

export const CandleChart = ({
  scenario,
  label,
  kind,
  height,
  showTime,
  className,
}: CandleChartProps) => {
  const { frameRef, hostRef, readoutRef, frameStyle, wrapStyle, levelKey } =
    useCandleChart({ scenario, kind, height, showTime })

  return (
    <div className={cn('mx-auto w-full', className)} style={wrapStyle}>
      <div
        ref={frameRef}
        role='img'
        aria-label={label}
        className='relative w-full'
        style={frameStyle}
      >
        <div
          ref={readoutRef}
          aria-hidden
          className='pointer-events-none absolute top-1 left-3 z-10 font-mono text-[11px] whitespace-pre text-muted-foreground tabular-nums'
        />
        <div ref={hostRef} className='absolute inset-0' />
      </div>
      {levelKey.length > 0 && (
        <ul className='flex flex-wrap gap-x-4 gap-y-1 px-4 pt-2 pb-1 text-xs text-muted-foreground'>
          {levelKey.map((level) => (
            <li key={level.id} className='inline-flex items-center gap-1.5'>
              <span
                aria-hidden
                className={cn('h-0.5 w-4 rounded-full', level.swatch)}
              />
              {level.label}
              <span className='font-mono tabular-nums'>{level.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
