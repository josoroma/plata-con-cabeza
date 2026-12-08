import { PatternDrill } from '@/app/(es)/velas/components/pattern-drill'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const PracticeSection = () => (
  <LessonSection id='practica' title='Entrenamiento'>
    <Prose>
      <p>
        Catorce rondas, una por patrón. Después la serie vuelve a empezar, así
        que puede repetirla hasta sacarla completa.
      </p>
    </Prose>
    <PatternDrill />
  </LessonSection>
)
