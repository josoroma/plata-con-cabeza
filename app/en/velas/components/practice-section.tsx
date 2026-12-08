import { PatternDrill } from '@/app/en/velas/components/pattern-drill'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const PracticeSection = () => (
  <LessonSection id='practica' title='Practice'>
    <Prose>
      <p>
        Fourteen rounds, one per pattern. Then the series starts again, so you
        can repeat it until you get every one right.
      </p>
    </Prose>
    <PatternDrill />
  </LessonSection>
)
