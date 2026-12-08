'use client'

import { NumberField } from '@/app/(es)/gestion-de-riesgo/components/number-field'
import {
  JOURNAL_CHART_LABEL,
  JOURNAL_CHIP_TONES,
  JOURNAL_SERIES,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { useRJournal } from '@/app/(es)/gestion-de-riesgo/hooks/use-r-journal'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const RJournal = () => {
  const {
    field,
    canAdd,
    onAddWin,
    onAddLoss,
    quickAdds,
    rows,
    data,
    stats,
    reading,
    onClear,
    onSample,
  } = useRJournal()

  return (
    <FigureFrame
      kind='Práctica'
      title='Bitácora en múltiplos de R'
      caption='Lo que anote se guarda solo en este navegador. La bitácora empieza con diez operaciones de ejemplo; toque una para quitarla.'
    >
      <div className='grid gap-4 px-5 pb-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-end'>
        <NumberField
          label={field.label}
          value={field.value}
          step={field.step}
          onChange={field.onChange}
        />
        <div className='flex flex-wrap gap-2'>
          <Button
            variant='outline'
            size='sm'
            disabled={!canAdd}
            onClick={onAddWin}
          >
            Anotar ganancia
          </Button>
          <Button
            variant='outline'
            size='sm'
            disabled={!canAdd}
            onClick={onAddLoss}
          >
            Anotar pérdida
          </Button>
          {quickAdds.map((item) => (
            <Button
              key={item.id}
              variant='ghost'
              size='sm'
              className='font-mono tabular-nums'
              onClick={item.onSelect}
            >
              {item.text}
            </Button>
          ))}
        </div>
      </div>
      <ul
        aria-label='Operaciones anotadas'
        className='flex flex-wrap gap-1.5 border-t px-5 py-3 empty:hidden'
      >
        {rows.map((row) => (
          <li key={row.id}>
            <button
              type='button'
              aria-label={row.removeLabel}
              title={row.removeLabel}
              onClick={row.onRemove}
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-mono text-xs tabular-nums transition-colors hover:border-foreground',
                JOURNAL_CHIP_TONES[row.tone],
              )}
            >
              {row.text} <span aria-hidden>×</span>
            </button>
          </li>
        ))}
      </ul>
      <div className='border-t pt-3'>
        <TrendChart
          label={JOURNAL_CHART_LABEL}
          data={data}
          series={JOURNAL_SERIES}
          xKey='n'
          yFormat='decimal'
          xFormat='number'
          reference={0}
          size='sm'
        />
      </div>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
      <div className='flex flex-wrap gap-2 border-t px-5 py-3'>
        <Button variant='ghost' size='sm' onClick={onSample}>
          Cargar el ejemplo
        </Button>
        <Button variant='ghost' size='sm' onClick={onClear}>
          Vaciar la bitácora
        </Button>
      </div>
    </FigureFrame>
  )
}
