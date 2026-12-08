'use client'

import { ArbitrageTrack } from '@/app/(es)/etfs/components/arbitrage-track'
import { SliderPanel } from '@/app/en/etfs/components/slider-panel'
import { useArbitrageDemo } from '@/app/en/etfs/hooks/use-arbitrage-demo'
import { arbitrageNote } from '@/app/en/etfs/utils'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const ArbitrageDemo = () => {
  const demo = useArbitrageDemo()
  const note = arbitrageNote()

  return (
    <FigureFrame
      kind='Lab'
      title='How arbitrage closes a premium'
      caption={note}
    >
      <SliderPanel fields={demo.fields} onReset={demo.onReset} />
      <div className='border-t px-3 pt-4 pb-2'>
        <ArbitrageTrack geometry={demo.geometry} label={demo.label} />
      </div>
      <div className='flex flex-wrap items-center gap-3 px-5 pb-4'>
        <Button size='sm' disabled={!demo.canAdvance} onClick={demo.onNext}>
          Advance one round
        </Button>
        <Button variant='outline' size='sm' onClick={demo.onRestart}>
          Back to round 0
        </Button>
        <p
          aria-live='polite'
          className='font-mono text-xs text-muted-foreground'
        >
          {demo.roundLabel}
        </p>
      </div>
      <StatRow stats={demo.stats} className='border-t' />
      <Reading>{demo.reading}</Reading>
    </FigureFrame>
  )
}
