'use client'

import { COMPARISON_SOURCES } from '@/app/(es)/costa-rica/constants'
import { useComparisonTable } from '@/app/(es)/costa-rica/hooks/use-comparison-table'
import { ChoiceField } from '@/components/controls/choice-field'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const ComparisonTable = () => {
  const { criterion, origin, view } = useComparisonTable()

  return (
    <FigureFrame
      kind='Comparación'
      title='Diez maneras de invertir, criterio por criterio'
      caption={
        <>
          Datos al 6 de diciembre de 2026; cuando una cifra es de otra fecha, la
          celda lo dice. Con «Todos», la tabla completa se desplaza hacia los
          lados. Ninguna fila es una recomendación.
          {COMPARISON_SOURCES.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <div className='flex flex-col gap-3 px-5 pb-4'>
        <ChoiceField
          label='Criterio'
          options={criterion.options}
          value={criterion.value}
          onChange={criterion.onChange}
        />
        <ChoiceField
          label='Dónde está la opción'
          options={origin.options}
          value={origin.value}
          onChange={origin.onChange}
        />
      </div>
      <div className='overflow-x-auto'>
        <div className={cn(view.isWide && 'min-w-[72rem]')}>
          <CompareTable
            caption={view.caption}
            rowHeader='Opción'
            columns={view.columns}
            rows={view.rows}
          />
        </div>
      </div>
    </FigureFrame>
  )
}
