'use client'

import { useDetailExplorer } from '@/app/(es)/bitcoin-y-cripto/hooks/use-detail-explorer'
import type { DetailExplorerProps } from '@/app/(es)/bitcoin-y-cripto/types'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

/** Pick one case from a list and read its figures and its story. */
export const DetailExplorer = ({
  kind,
  title,
  label,
  options,
  initial,
  details,
}: DetailExplorerProps) => {
  const explorer = useDetailExplorer(options, initial, details)

  return (
    <FigureFrame kind={kind} title={title}>
      <div className='px-5 pb-4'>
        <ChoiceField
          label={label}
          options={explorer.options}
          value={explorer.value}
          onChange={explorer.onChange}
        />
      </div>
      <StatRow stats={explorer.detail.stats} className='border-t' />
      <dl className='flex flex-col gap-3 border-t px-5 py-4 text-sm leading-6'>
        {explorer.detail.rows.map((row) => (
          <div key={row.id} className='grid gap-1 sm:grid-cols-[10rem_1fr]'>
            <dt className='font-medium text-foreground'>{row.label}</dt>
            <dd className='text-muted-foreground'>{row.text}</dd>
          </div>
        ))}
      </dl>
      <Reading>{explorer.detail.reading}</Reading>
    </FigureFrame>
  )
}
