'use client'

import { FundTable } from '@/app/(es)/etfs/components/fund-table'
import { useFundFinder } from '@/app/(es)/etfs/hooks/use-fund-finder'
import { finderNote } from '@/app/(es)/etfs/utils'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FundFinder = () => {
  const finder = useFundFinder()
  const note = finderNote()

  return (
    <FigureFrame
      kind='Comparación'
      title='Fondos de referencia por exposición'
      caption={note}
    >
      <div className='flex flex-col gap-4 px-5 pb-4'>
        <div className='flex flex-col gap-1.5'>
          <p className='text-xs text-muted-foreground'>Exposición</p>
          <ChoiceField
            label='Exposición'
            options={finder.exposure.options}
            value={finder.exposure.value}
            onChange={finder.exposure.onChange}
          />
        </div>
        <div className='flex flex-wrap gap-x-6 gap-y-4'>
          <div className='flex flex-col gap-1.5'>
            <p className='text-xs text-muted-foreground'>Domicilio</p>
            <ChoiceField
              label='Domicilio'
              options={finder.domicile.options}
              value={finder.domicile.value}
              onChange={finder.domicile.onChange}
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <p className='text-xs text-muted-foreground'>Dividendos</p>
            <ChoiceField
              label='Qué hace el fondo con los dividendos'
              options={finder.policy.options}
              value={finder.policy.value}
              onChange={finder.policy.onChange}
            />
          </div>
        </div>
      </div>
      <FundTable
        caption='Fondos cotizados de referencia, con índice, domicilio, comisión anual, fecha de inicio y política de dividendos'
        rows={finder.rows}
      />
      <Reading>{finder.summary}</Reading>
    </FigureFrame>
  )
}
