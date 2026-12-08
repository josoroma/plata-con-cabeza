import {
  KEY_POINTS,
  QUIZ,
  SLUG,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { KeyPoints } from '@/components/lesson/key-points'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Quiz } from '@/components/quiz/quiz'
import { toPublicQuestions } from '@/lib/quiz/utils'

export const ReviewSection = () => (
  <LessonSection id='repaso' title='Repaso'>
    <KeyPoints items={KEY_POINTS} />
    <Quiz slug={SLUG} questions={toPublicQuestions(QUIZ)} />
  </LessonSection>
)
