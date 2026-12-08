'use client'

import { useCompositionExplorer } from '@/app/(es)/mercados-e-indices/hooks/use-composition-explorer'
import { DonutChart } from '@/components/charts/donut-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const CompositionExplorer = () => {
  const view = useCompositionExplorer()

  return (
    <FigureFrame kind='Gráfico' title='Qué hay dentro de cada índice'>
      <ul className='flex flex-wrap gap-1.5 px-5 pb-4'>
        {view.chips.map((chip) => (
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
      <div className='border-t pt-4'>
        <DonutChart label={view.label} slices={view.slices} format='percent' />
      </div>
      <StatRow stats={view.stats} className='border-t' />
      <Reading>
        {view.reading}
        <Cite source={view.source} />
      </Reading>
    </FigureFrame>
  )
}
