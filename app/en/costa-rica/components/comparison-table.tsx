'use client'

import { COMPARISON_SOURCES } from '@/app/en/costa-rica/constants'
import { useComparisonTable } from '@/app/en/costa-rica/hooks/use-comparison-table'
import { ChoiceField } from '@/components/controls/choice-field'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const ComparisonTable = () => {
  const { criterion, origin, view } = useComparisonTable()

  return (
    <FigureFrame
      kind='Comparison'
      title='Ten ways to invest, criterion by criterion'
      caption={
        <>
          Data as of December 6, 2026; when a figure is from another date, the
          cell says so. With “All”, the full table scrolls sideways. No row is a
          recommendation.
          {COMPARISON_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <div className='flex flex-col gap-3 px-5 pb-4'>
        <ChoiceField
          label='Criterion'
          options={criterion.options}
          value={criterion.value}
          onChange={criterion.onChange}
        />
        <ChoiceField
          label='Where the option is'
          options={origin.options}
          value={origin.value}
          onChange={origin.onChange}
        />
      </div>
      <div className='overflow-x-auto'>
        <div className={cn(view.isWide && 'min-w-[72rem]')}>
          <CompareTable
            caption={view.caption}
            rowHeader='Option'
            columns={view.columns}
            rows={view.rows}
          />
        </div>
      </div>
    </FigureFrame>
  )
}
