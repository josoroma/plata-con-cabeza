'use client'

import { useMiningDemo } from '@/app/(es)/bitcoin-y-cripto/hooks/use-mining-demo'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const MiningDemo = () => {
  const demo = useMiningDemo()

  return (
    <FigureFrame kind='Laboratorio' title='Mine un bloque'>
      <div className='grid gap-6 px-5 pb-5 lg:grid-cols-2'>
        <div className='flex flex-col gap-5'>
          <div className='flex flex-col gap-2'>
            <p className='text-sm text-muted-foreground'>
              Contenido del bloque
            </p>
            <ChoiceField
              label='Contenido del bloque'
              options={demo.payloads}
              value={demo.payload}
              onChange={demo.onPayload}
            />
          </div>
          {demo.fields.map((field) => (
            <SliderField
              key={field.id}
              label={field.label}
              display={field.display}
              value={field.value}
              min={field.min}
              max={field.max}
              step={field.step}
              onChange={field.onChange}
            />
          ))}
          <div className='flex flex-wrap gap-2'>
            <Button size='sm' onClick={demo.onMine}>
              Minar
            </Button>
            <Button variant='outline' size='sm' onClick={demo.onTry}>
              Probar otro nonce
            </Button>
            <Button variant='ghost' size='sm' onClick={demo.onReset}>
              Reiniciar
            </Button>
          </div>
        </div>
        <div className='flex flex-col gap-3 rounded-2xl bg-muted/50 p-4 font-mono text-xs'>
          <dl className='flex flex-col gap-2'>
            {demo.lines.map((line) => (
              <div key={line.id} className='flex justify-between gap-4'>
                <dt className='text-muted-foreground'>{line.label}</dt>
                <dd className='text-right text-foreground'>{line.text}</dd>
              </div>
            ))}
          </dl>
          <div className='border-t pt-3'>
            <p className='text-muted-foreground'>Hash SHA-256</p>
            <p aria-live='polite' className='mt-1 break-all'>
              <span
                className={cn(
                  'font-semibold',
                  demo.hash.isValid ? 'text-bull' : 'text-bear',
                )}
              >
                {demo.hash.lead}
              </span>
              <span className='text-muted-foreground'>{demo.hash.rest}</span>
            </p>
          </div>
        </div>
      </div>
      <StatRow stats={demo.stats} className='border-t' />
      <Reading>{demo.reading}</Reading>
    </FigureFrame>
  )
}
