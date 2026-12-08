'use client'

import { SizingTable } from '@/app/(es)/simulador/components/sizing-table'
import type { PositionPanelProps } from '@/app/(es)/simulador/types'
import { Button } from '@/components/ui/button'

export const PositionPanel = ({
  title,
  rows,
  stopDownLabel,
  stopUpLabel,
  canStopDown,
  canStopUp,
  hasTarget,
  canStopToEntry,
  onStopDown,
  onStopUp,
  onStopToEntry,
  onRemoveTarget,
  onClose,
}: PositionPanelProps) => (
  <div className='flex flex-col gap-4 border-t px-5 py-4'>
    <SizingTable caption={title} lines={rows} />
    <div className='flex flex-wrap gap-2'>
      <Button
        size='sm'
        variant='outline'
        focusableWhenDisabled
        disabled={!canStopDown}
        onClick={onStopDown}
      >
        {stopDownLabel}
      </Button>
      <Button
        size='sm'
        variant='outline'
        focusableWhenDisabled
        disabled={!canStopUp}
        onClick={onStopUp}
      >
        {stopUpLabel}
      </Button>
      <Button
        size='sm'
        variant='outline'
        focusableWhenDisabled
        disabled={!canStopToEntry}
        onClick={onStopToEntry}
      >
        Stop a la entrada
      </Button>
      {hasTarget && (
        <Button size='sm' variant='outline' onClick={onRemoveTarget}>
          Quitar objetivo
        </Button>
      )}
      <Button size='sm' variant='secondary' onClick={onClose}>
        Cerrar en la próxima apertura
      </Button>
    </div>
    <p className='text-xs leading-5 text-muted-foreground'>
      El stop y el objetivo se revisan dentro de cada vela nueva. Para mover el
      stop, el nuevo precio tiene que quedar del lado de la pérdida respecto al
      último cierre.
    </p>
  </div>
)
