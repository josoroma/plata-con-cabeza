'use client'

import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import { usePartExplorer } from '@/app/en/bots-de-trading/hooks/use-part-explorer'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const PartExplorer = () => {
  const { chips, part } = usePartExplorer()

  return (
    <FigureFrame
      kind='Catalogue'
      title='Six parts, one after another'
      caption='Data comes in through the first part and the order goes out through the fourth. Monitoring and the kill switch watch the whole chain.'
    >
      <ol className='flex flex-wrap gap-1.5 px-5 pb-4'>
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type='button'
              aria-pressed={chip.isActive}
              onClick={chip.onSelect}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ring-1 ring-foreground/10 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
                chip.isActive &&
                  'bg-signal/15 text-foreground ring-signal/60 hover:bg-signal/15',
              )}
            >
              <span className='font-mono text-xs text-muted-foreground tabular-nums'>
                {chip.step}
              </span>
              {chip.name}
            </button>
          </li>
        ))}
      </ol>
      <div
        aria-live='polite'
        className='flex flex-col gap-3 border-t px-5 py-4 text-sm leading-6'
      >
        <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
          <p className='font-heading text-lg font-semibold tracking-tight'>
            {part.name}
          </p>
          <p className='text-xs text-muted-foreground'>
            In Spanish: {part.english}
          </p>
        </div>
        <p>
          <span className='font-medium'>What it does. </span>
          <span className='text-muted-foreground'>{part.does}</span>
        </p>
        <p>
          <span className='font-medium'>How it fails. </span>
          <span className='text-muted-foreground'>{part.fails}</span>
        </p>
        <p>
          <span className='font-medium'>What limits the damage. </span>
          <span className='text-muted-foreground'>{part.limits}</span>
        </p>
        <p className='text-xs text-muted-foreground'>
          <CiteList label='Sources for this part' sources={part.sources} />
        </p>
      </div>
    </FigureFrame>
  )
}
