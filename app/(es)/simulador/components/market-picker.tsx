'use client'

import type { MarketPickerProps } from '@/app/(es)/simulador/types'
import { ChoiceField } from '@/components/controls/choice-field'
import { Button } from '@/components/ui/button'

export const MarketPicker = ({
  choice,
  canLoad,
  loadHint,
  resetNote,
  isConfirming,
  onLoad,
  onAskReset,
  onConfirmReset,
  onCancelReset,
}: MarketPickerProps) => (
  <div className='flex flex-col gap-3 px-5 pb-4'>
    <div className='flex flex-col gap-1.5'>
      <span className='text-xs text-muted-foreground'>Próximo mercado</span>
      <ChoiceField
        label='Próximo mercado'
        options={choice.options}
        value={choice.value}
        onChange={choice.onChange}
      />
    </div>
    <div className='flex flex-wrap items-center gap-2'>
      <Button size='sm' disabled={!canLoad} onClick={onLoad}>
        Cargar mercado
      </Button>
      <Button size='sm' variant='ghost' onClick={onAskReset}>
        Empezar de nuevo
      </Button>
      {loadHint && (
        <span className='text-xs leading-5 text-muted-foreground'>
          {loadHint}
        </span>
      )}
    </div>
    {isConfirming && (
      <div className='flex flex-col gap-3 rounded-2xl bg-muted/60 px-4 py-3 text-sm leading-6 sm:flex-row sm:items-center'>
        <p className='min-w-0 flex-1'>{resetNote}</p>
        <div className='flex flex-wrap gap-2'>
          <Button size='sm' variant='destructive' onClick={onConfirmReset}>
            Sí, empezar de nuevo
          </Button>
          <Button size='sm' variant='outline' onClick={onCancelReset}>
            Cancelar
          </Button>
        </div>
      </div>
    )}
  </div>
)
