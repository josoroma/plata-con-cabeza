'use client'

import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import { ToggleList } from '@/app/(es)/bots-de-trading/components/toggle-list'
import { KEY_SOURCES } from '@/app/en/bots-de-trading/constants'
import { useKeyLab } from '@/app/en/bots-de-trading/hooks/use-key-lab'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const KeyLab = () => {
  const { items, stats, threats, notes, onReset } = useKeyLab()

  return (
    <FigureFrame
      kind='Practice'
      title='Build your bot’s key'
      caption={
        <>
          The starting key has withdrawal permission, with no IP restriction or
          expiry date.{' '}
          <CiteList
            label='Kraken and Binance rules, and the 3Commas case'
            sources={KEY_SOURCES}
          />
        </>
      }
    >
      <div className='flex justify-end px-5 pb-3'>
        <Button variant='outline' size='sm' onClick={onReset}>
          Start over
        </Button>
      </div>
      <ToggleList label='Key permissions and restrictions' items={items} />
      <StatRow stats={stats} className='border-t' />
      <div
        aria-live='polite'
        className='grid gap-4 border-t px-5 py-4 text-sm leading-6 sm:grid-cols-2'
      >
        <div>
          <p className='font-medium'>Whoever copies this key can</p>
          <ul className='mt-1 list-disc space-y-1 pl-5 text-muted-foreground marker:text-muted-foreground'>
            {threats.map((threat) => (
              <li key={threat}>{threat}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className='font-medium'>What the platforms say</p>
          <ul className='mt-1 list-disc space-y-1 pl-5 text-muted-foreground marker:text-muted-foreground'>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </FigureFrame>
  )
}
