'use client'

import { useUiText } from '@/hooks/use-ui-text'
import { OPTION_STYLES } from '@/lib/quiz/constants'
import type { QuizQuestionProps } from '@/lib/quiz/types'
import { cn } from '@/lib/utils'

export const QuizQuestion = ({
  number,
  prompt,
  options,
  feedback,
}: QuizQuestionProps) => {
  const text = useUiText()

  return (
    <fieldset className='border-t px-5 py-5'>
      <legend className='float-left mb-3 w-full text-[0.95rem] leading-6 font-medium'>
        <span className='mr-2 font-mono text-xs text-muted-foreground tabular-nums'>
          {number}.
        </span>
        {prompt}
      </legend>
      <div role='radiogroup' className='clear-both flex flex-col gap-2'>
        {options.map((option) => (
          <button
            key={option.id}
            type='button'
            role='radio'
            aria-checked={option.isChecked}
            disabled={option.isDisabled}
            onClick={option.onSelect}
            className={cn(
              'rounded-2xl px-4 py-2.5 text-left text-sm leading-6 ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
              OPTION_STYLES[option.state],
            )}
          >
            {option.text}
          </button>
        ))}
      </div>
      {feedback && (
        <p className='mt-3 text-sm leading-6 text-muted-foreground'>
          <span
            className={cn(
              'mr-1.5 font-medium',
              feedback.isCorrect ? 'text-bull' : 'text-bear',
            )}
          >
            {feedback.isCorrect ? text.quizCorrect : text.quizWrong}
          </span>
          {feedback.explanation}
        </p>
      )}
    </fieldset>
  )
}
