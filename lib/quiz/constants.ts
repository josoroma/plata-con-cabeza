import type { OptionState } from '@/lib/quiz/types'

export const OPTION_STYLES: Record<OptionState, string> = {
  idle: 'ring-foreground/10 hover:bg-accent',
  selected: 'bg-signal/10 ring-signal/60',
  correct: 'bg-bull/10 ring-bull/60',
  wrong: 'bg-bear/10 ring-bear/60',
}

export const QUIZ_ERROR = 'No se pudo corregir la prueba. Inténtelo de nuevo.'
