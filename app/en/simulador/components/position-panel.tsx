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
        Stop to entry
      </Button>
      {hasTarget && (
        <Button size='sm' variant='outline' onClick={onRemoveTarget}>
          Remove target
        </Button>
      )}
      <Button size='sm' variant='secondary' onClick={onClose}>
        Close at the next open
      </Button>
    </div>
    <p className='text-xs leading-5 text-muted-foreground'>
      The stop and the target are checked within each new candle. To move the
      stop, the new price has to stay on the losing side of the last close.
    </p>
  </div>
)
