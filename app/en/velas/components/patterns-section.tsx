import { PatternExplorer } from '@/app/en/velas/components/pattern-explorer'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const PatternsSection = () => (
  <LessonSection id='patrones' title='The most common patterns'>
    <Prose>
      <p>
        The names come from Japan, where rice merchants already kept similar
        charts in the eighteenth century. Today every platform draws them, and
        the names circulate in English, in Spanish or half translated.
      </p>
      <p>
        Patterns are grouped by what they announce: a possible reversal, a pause
        or a continuation of the move. Almost all reversal patterns need a prior
        trend. A hammer only means something after a fall, because what it shows
        is a failed attempt to keep going down.
      </p>
      <p>
        In the catalogue, the fully coloured candles form the pattern and the
        faded ones are the context. Look at both.
      </p>
    </Prose>
    <PatternExplorer />
  </LessonSection>
)
