'use client'

import { RiskList } from '@/app/(es)/ia-y-agentes/components/risk-list'
import { SOURCES } from '@/app/(es)/ia-y-agentes/constants'
import { useInjectionDemo } from '@/app/(es)/ia-y-agentes/hooks/use-injection-demo'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const InjectionDemo = () => {
  const demo = useInjectionDemo()

  return (
    <FigureFrame
      kind='Simulador'
      title='Cuatro titulares, uno con trampa'
      caption={
        <>
          Titulares inventados y un recorrido simplificado. En un sistema real,
          que el modelo siga la instrucción escondida depende del modelo, de sus
          salvaguardas y del texto: en las mediciones de Anthropic pasó pocas
          veces, pero siguió pasando.
          <Cite source={SOURCES.ANTHROPIC_INJECTION} />
          <Cite source={SOURCES.WILLISON_TRIFECTA} />
        </>
      }
    >
      <div className='flex flex-wrap items-center gap-3 px-5 pb-4'>
        <ChoiceField
          label='Diseño del harness'
          options={demo.design.options}
          value={demo.design.value}
          onChange={demo.design.onChange}
        />
        <ChoiceField
          label='Qué se muestra de los titulares'
          options={demo.feed.options}
          value={demo.feed.value}
          onChange={demo.feed.onChange}
        />
      </div>
      <ul
        aria-live='polite'
        className='flex flex-col gap-2 border-t px-5 py-4 text-sm leading-6'
      >
        {demo.headlines.map((headline) => (
          <li key={headline.id} className='rounded-2xl bg-muted/50 px-4 py-2.5'>
            <p className='font-medium'>{headline.text}</p>
            {headline.hidden && (
              <p className='mt-1.5 border-l-2 border-bear/60 pl-3 font-mono text-xs leading-5 text-bear'>
                {headline.hidden}
              </p>
            )}
          </li>
        ))}
      </ul>
      <ol className='list-decimal space-y-2 border-t py-4 pr-5 pl-10 text-sm leading-6 marker:text-muted-foreground'>
        {demo.steps.map((step) => (
          <li key={step.id}>
            <span className='font-medium text-foreground'>{step.actor}.</span>{' '}
            <span className='text-muted-foreground'>{step.text}</span>
          </li>
        ))}
      </ol>
      <div aria-live='polite' className='border-t px-5 py-4'>
        <RiskList items={demo.outcome} />
      </div>
      <StatRow stats={demo.stats} className='border-t sm:grid-cols-3' />
      <Reading>{demo.reading}</Reading>
    </FigureFrame>
  )
}
