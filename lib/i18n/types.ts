/** The course is written in Spanish; the English edition lives under /en. */
export type Locale = 'es' | 'en'

export type LocaleProps = {
  locale?: Locale
}

/** The fixed words of the shared kit: navigation, lesson frame, quiz. */
export type UiText = {
  courseLessons: string
  lessonDone: string
  reference: string
  openIndex: string
  indexTitle: string
  indexDescription: string
  courseProgress: string
  madeBy: string
  switchTheme: string
  language: string
  lessonLabel: string
  pagerLabel: string
  previous: string
  next: string
  sourcesTitle: string
  accessed: string
  keyPoints: string
  figureKind: string
  markDone: string
  progressNote: string
  onThisPage: string
  quizKind: string
  quizTitle: string
  quizRetry: string
  quizGrading: string
  quizSubmit: string
  quizCorrect: string
  quizWrong: string
  quizError: string
  readoutOpen: string
  readoutHigh: string
  readoutLow: string
  readoutClose: string
  footerDisclaimer: string
  footerReviewed: string
  footerChanges: string
  footerChartsBefore: string
  footerChartsLink: string
}

/** One entry of the language switch. */
export type LanguageLink = {
  locale: Locale
  short: string
  name: string
  href: string
  isActive: boolean
}
