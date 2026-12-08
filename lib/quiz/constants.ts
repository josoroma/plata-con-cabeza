import type { Locale } from '@/lib/i18n/types'
import type { OptionState } from '@/lib/quiz/types'

export const OPTION_STYLES: Record<OptionState, string> = {
  idle: 'ring-foreground/10 hover:bg-accent',
  selected: 'bg-signal/10 ring-signal/60',
  correct: 'bg-bull/10 ring-bull/60',
  wrong: 'bg-bear/10 ring-bear/60',
}

/** What to say after grading: everything right, most of it, or less. */
export const SCORE_MESSAGES: Record<
  Locale,
  Record<'all' | 'most' | 'few', string>
> = {
  es: {
    all: 'Todo correcto. Puede pasar a la siguiente lección.',
    most: 'Buen resultado. Revise las explicaciones de las que falló.',
    few: 'Vale la pena releer las secciones marcadas y volver a intentarlo.',
  },
  en: {
    all: 'All correct. You can move on to the next lesson.',
    most: 'Good result. Read the explanations for the ones you missed.',
    few: 'Reread the sections behind the questions you missed, then try again.',
  },
}
