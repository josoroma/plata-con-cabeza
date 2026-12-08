'use client'

import { SOURCES } from '@/app/en/bonos/constants'
import { useRatingLadder } from '@/app/en/bonos/hooks/use-rating-ladder'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const RatingLadder = () => {
  const { rows, stats, reading } = useRatingLadder()

  return (
    <FigureFrame
      kind='Lab'
      title='From AAA to default, with Costa Rica marked'
      caption={
        <>
          Equivalent scales of S&amp;P and Fitch (top) and of Moody’s (bottom).
          The default rates are averages for companies rated by S&amp;P between
          1981 and 2008, not for countries.
          <Cite source={SOURCES.WIKIPEDIA_RATINGS} /> CR marks where the three
          agencies placed Costa Rica as of December 2, 2026.
          <Cite source={SOURCES.FINANCIERO_GRADO_INVERSION} />
        </>
      }
    >
      <ol className='flex flex-col px-5 pb-4'>
        {rows.map((row) => (
          <li
            key={row.id}
            className={cn(
              'grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 border-b py-2 sm:grid-cols-[11rem_minmax(0,1fr)]',
              row.isBoundary && 'border-b-2 border-dashed border-signal/60',
            )}
          >
            <span className='text-xs leading-4 text-muted-foreground'>
              {row.name}
            </span>
            <ul className='flex flex-wrap gap-1.5'>
              {row.chips.map((chip) => (
                <li key={chip.id}>
                  <button
                    type='button'
                    aria-pressed={chip.isActive}
                    aria-label={chip.ariaLabel}
                    onClick={chip.onSelect}
                    className={cn(
                      'flex items-baseline gap-1 rounded-full px-2.5 py-1 font-mono text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                      chip.isActive &&
                        'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
                    )}
                  >
                    {chip.label}
                    <span className='text-[10px] text-muted-foreground'>
                      {chip.secondary}
                    </span>
                    {chip.marker && (
                      <span className='rounded-full bg-btc/20 px-1.5 font-sans text-[10px] font-medium text-btc'>
                        CR
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className='px-5 pb-3 text-xs text-muted-foreground'>
        The dotted line separates investment grade, above, from speculative
        grade.
      </p>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
