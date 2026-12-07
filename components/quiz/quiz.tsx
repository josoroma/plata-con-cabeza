'use client'

import { FigureFrame } from '@/components/lesson/figure-frame'
import { QuizQuestion } from '@/components/quiz/quiz-question'
import { Button } from '@/components/ui/button'
import { useQuiz } from '@/hooks/use-quiz'
import type { QuizProps } from '@/lib/quiz/types'

/** A short self-test, graded against the lesson's answer key on submit. */
export const Quiz = ({ slug, questions }: QuizProps) => {
  const quiz = useQuiz({ slug, questions })

  return (
    <FigureFrame kind='Prueba' title='Compruebe lo que aprendió'>
      {quiz.items.map((item) => (
        <QuizQuestion
          key={item.id}
          number={item.number}
          prompt={item.prompt}
          options={item.options}
          feedback={item.feedback}
        />
      ))}
      <div
        aria-live='polite'
        className='flex flex-wrap items-center gap-x-4 gap-y-2 border-t px-5 py-4'
      >
        {quiz.isGraded ? (
          <Button variant='outline' onClick={quiz.onReset}>
            Intentar de nuevo
          </Button>
        ) : (
          <Button disabled={!quiz.canSubmit} onClick={quiz.onSubmit}>
            {quiz.isPending ? 'Corrigiendo…' : 'Corregir'}
          </Button>
        )}
        {quiz.isGraded && (
          <p className='text-sm leading-6'>
            <span className='font-medium'>{quiz.scoreLabel}.</span>{' '}
            <span className='text-muted-foreground'>{quiz.scoreMessage}</span>
          </p>
        )}
        {quiz.error && <p className='text-sm text-bear'>{quiz.error}</p>}
      </div>
    </FigureFrame>
  )
}
