'use client'

import { FundTable } from '@/app/en/etfs/components/fund-table'
import { useFundFinder } from '@/app/en/etfs/hooks/use-fund-finder'
import { finderNote } from '@/app/en/etfs/utils'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FundFinder = () => {
  const finder = useFundFinder()
  const note = finderNote()

  return (
    <FigureFrame
      kind='Comparison'
      title='Reference funds by exposure'
      caption={note}
    >
      <div className='flex flex-col gap-4 px-5 pb-4'>
        <div className='flex flex-col gap-1.5'>
          <p className='text-xs text-muted-foreground'>Exposure</p>
          <ChoiceField
            label='Exposure'
            options={finder.exposure.options}
            value={finder.exposure.value}
            onChange={finder.exposure.onChange}
          />
        </div>
        <div className='flex flex-wrap gap-x-6 gap-y-4'>
          <div className='flex flex-col gap-1.5'>
            <p className='text-xs text-muted-foreground'>Domicile</p>
            <ChoiceField
              label='Domicile'
              options={finder.domicile.options}
              value={finder.domicile.value}
              onChange={finder.domicile.onChange}
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <p className='text-xs text-muted-foreground'>Dividends</p>
            <ChoiceField
              label='What the fund does with dividends'
              options={finder.policy.options}
              value={finder.policy.value}
              onChange={finder.policy.onChange}
            />
          </div>
        </div>
      </div>
      <FundTable
        caption='Reference exchange-traded funds, with index, domicile, yearly fee, launch date and dividend policy'
        rows={finder.rows}
      />
      <Reading>{finder.summary}</Reading>
    </FigureFrame>
  )
}
