'use client'

import type { ReplayBarProps } from '@/app/(es)/simulador/types'
import { Button } from '@/components/ui/button'

export const ReplayBar = ({
  progress,
  canAdvance,
  onNext,
  onSkip,
}: ReplayBarProps) => (
  <div className='flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3'>
    <p className='font-mono text-xs text-muted-foreground tabular-nums'>
      {progress}
    </p>
    <div className='flex gap-2'>
      <Button
        size='sm'
        variant='outline'
        focusableWhenDisabled
        disabled={!canAdvance}
        onClick={onSkip}
      >
        Advance 5
      </Button>
      <Button
        size='sm'
        focusableWhenDisabled
        disabled={!canAdvance}
        onClick={onNext}
      >
        Next candle
      </Button>
    </div>
  </div>
)
