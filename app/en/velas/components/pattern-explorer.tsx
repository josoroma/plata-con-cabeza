'use client'

import { BIAS_STYLES } from '@/app/(es)/velas/constants'
import { usePatternExplorer } from '@/app/en/velas/hooks/use-pattern-explorer'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export const PatternExplorer = () => {
  const {
    filter,
    chips,
    pattern,
    biasLabel,
    spanishName,
    countLabel,
    scenario,
    chartLabel,
  } = usePatternExplorer()

  return (
    <FigureFrame kind='Catalogue' title='Fourteen patterns, one by one'>
      <div className='flex flex-col gap-3 px-5 pb-4'>
        <ChoiceField
          label='Filter by number of candles'
          options={filter.options}
          value={filter.value}
          onChange={filter.onChange}
        />
        <ul className='flex flex-wrap gap-1.5'>
          {chips.map((chip) => (
            <li key={chip.id}>
              <button
                type='button'
                aria-pressed={chip.isActive}
                onClick={chip.onSelect}
                className={cn(
                  'rounded-full px-3 py-1 text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                  chip.isActive &&
                    'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
                )}
              >
                {chip.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className='grid gap-x-6 border-t lg:grid-cols-[minmax(0,1fr)_20rem]'>
        <div className='px-1 py-3 sm:px-2'>
          <CandleChart scenario={scenario} label={chartLabel} height={260} />
        </div>
        <div
          aria-live='polite'
          className='flex flex-col gap-3 border-t px-5 py-4 text-sm leading-6 lg:border-t-0 lg:border-l'
        >
          <div className='flex flex-wrap items-center gap-2'>
            <p className='font-heading text-lg font-semibold tracking-tight'>
              {pattern.name}
            </p>
            <Badge className={BIAS_STYLES[pattern.bias]}>{biasLabel}</Badge>
            <Badge variant='outline'>{countLabel}</Badge>
          </div>
          <p className='text-xs text-muted-foreground'>
            In Spanish: {spanishName}
          </p>
          <p>
            <span className='font-medium'>What it looks like. </span>
            <span className='text-muted-foreground'>{pattern.shape}</span>
          </p>
          <p>
            <span className='font-medium'>What it suggests. </span>
            <span className='text-muted-foreground'>{pattern.meaning}</span>
          </p>
          <p>
            <span className='font-medium'>When to be wary. </span>
            <span className='text-muted-foreground'>{pattern.caution}</span>
          </p>
        </div>
      </div>
    </FigureFrame>
  )
}
