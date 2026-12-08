'use client'

import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import { ToggleList } from '@/app/(es)/bots-de-trading/components/toggle-list'
import { KEY_SOURCES } from '@/app/(es)/bots-de-trading/constants'
import { useKeyLab } from '@/app/(es)/bots-de-trading/hooks/use-key-lab'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const KeyLab = () => {
  const { items, stats, threats, notes, onReset } = useKeyLab()

  return (
    <FigureFrame
      kind='Práctica'
      title='Arme la llave de su bot'
      caption={
        <>
          La llave del inicio tiene permiso de retiro, sin restricción de IP ni
          vencimiento.{' '}
          <CiteList
            label='Reglas de Kraken y Binance, y caso de 3Commas'
            sources={KEY_SOURCES}
          />
        </>
      }
    >
      <div className='flex justify-end px-5 pb-3'>
        <Button variant='outline' size='sm' onClick={onReset}>
          Volver al inicio
        </Button>
      </div>
      <ToggleList label='Permisos y restricciones de la llave' items={items} />
      <StatRow stats={stats} className='border-t' />
      <div
        aria-live='polite'
        className='grid gap-4 border-t px-5 py-4 text-sm leading-6 sm:grid-cols-2'
      >
        <div>
          <p className='font-medium'>Quien copie esta llave puede</p>
          <ul className='mt-1 list-disc space-y-1 pl-5 text-muted-foreground marker:text-muted-foreground'>
            {threats.map((threat) => (
              <li key={threat}>{threat}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className='font-medium'>Lo que dicen las plataformas</p>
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
