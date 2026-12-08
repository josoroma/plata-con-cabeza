'use client'

import { CiteList } from '@/app/en/costa-rica/components/cite-list'
import { useDecisionAid } from '@/app/en/costa-rica/hooks/use-decision-aid'
import { ChoiceField } from '@/components/controls/choice-field'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DecisionAid = () => {
  const { cards } = useDecisionAid()

  return (
    <FigureFrame
      kind='Practice'
      title='Four questions to sort out the comparison'
      caption='The answers do not pick a product. Each one shows what it implies for the options in Costa Rica and for those abroad, with data as of December 6, 2026.'
    >
      <div className='flex flex-col divide-y border-t'>
        {cards.map((card) => (
          <div key={card.id} className='flex flex-col gap-3 px-5 py-4'>
            <p className='font-medium'>{card.prompt}</p>
            <ChoiceField
              label={card.prompt}
              options={card.options}
              value={card.value}
              onChange={card.onChange}
            />
            <div
              aria-live='polite'
              className='grid gap-3 text-sm leading-6 sm:grid-cols-2'
            >
              <div>
                <p className='font-medium'>In Costa Rica</p>
                <p className='text-muted-foreground'>{card.local}</p>
              </div>
              <div>
                <p className='font-medium'>Abroad</p>
                <p className='text-muted-foreground'>{card.foreign}</p>
              </div>
            </div>
            <CiteList sources={card.sources} />
          </div>
        ))}
      </div>
    </FigureFrame>
  )
}
