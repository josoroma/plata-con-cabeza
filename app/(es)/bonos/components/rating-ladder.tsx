'use client'

import { SOURCES } from '@/app/(es)/bonos/constants'
import { useRatingLadder } from '@/app/(es)/bonos/hooks/use-rating-ladder'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const RatingLadder = () => {
  const { rows, stats, reading } = useRatingLadder()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='De AAA al impago, con Costa Rica marcada'
      caption={
        <>
          Escalas equivalentes de S&amp;P y Fitch (arriba) y de Moody’s (abajo).
          Las tasas de impago son promedios de empresas calificadas por S&amp;P
          entre 1981 y 2008, no de países.
          <Cite source={SOURCES.WIKIPEDIA_RATINGS} /> CR marca dónde ubicaban a
          Costa Rica las tres agencias al 2 de diciembre de 2026.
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
        La línea punteada separa el grado de inversión, arriba, del grado
        especulativo.
      </p>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
