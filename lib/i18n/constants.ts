import type { Locale, UiText } from '@/lib/i18n/types'

export const LOCALES: Locale[] = ['es', 'en']

export const DEFAULT_LOCALE: Locale = 'es'

/** Spanish keeps the root; every English URL starts with /en. */
export const ENGLISH_PREFIX = '/en'

export const HTML_LANG: Record<Locale, string> = { es: 'es-CR', en: 'en' }

export const LANGUAGE_NAMES: Record<Locale, { short: string; name: string }> = {
  es: { short: 'ES', name: 'Español' },
  en: { short: 'EN', name: 'English' },
}

export const UI_TEXT: Record<Locale, UiText> = {
  es: {
    courseLessons: 'Lecciones del curso',
    lessonDone: 'Lección completada',
    reference: 'Referencia',
    openIndex: 'Abrir el índice del curso',
    indexTitle: 'Índice del curso',
    indexDescription: 'Vaya a cualquier lección.',
    courseProgress: 'Avance del curso',
    madeBy: 'Hecho por',
    switchTheme: 'Cambiar entre tema claro y oscuro',
    language: 'Idioma',
    lessonLabel: 'Lección',
    pagerLabel: 'Lección anterior y siguiente',
    previous: 'Anterior',
    next: 'Siguiente',
    sourcesTitle: 'Fuentes de esta lección',
    accessed: 'Consultado el',
    keyPoints: 'Lo esencial',
    figureKind: 'Gráfico',
    markDone: 'Marcar como completada',
    progressNote: 'El avance se guarda solo en este navegador.',
    onThisPage: 'En esta lección',
    quizKind: 'Prueba',
    quizTitle: 'Compruebe lo que aprendió',
    quizRetry: 'Intentar de nuevo',
    quizGrading: 'Corrigiendo…',
    quizSubmit: 'Corregir',
    quizCorrect: 'Correcto.',
    quizWrong: 'No es esa.',
    quizError: 'No se pudo corregir la prueba. Inténtelo de nuevo.',
    readoutOpen: 'A',
    readoutHigh: 'Máx',
    readoutLow: 'Mín',
    readoutClose: 'C',
    footerDisclaimer:
      'es material educativo. No es asesoría financiera, legal ni tributaria, y no recomienda comprar ni vender ningún instrumento. Toda inversión puede perder valor.',
    footerReviewed: 'Cifras revisadas el',
    footerChanges:
      'Las tasas, los precios y las reglas cambian: confirme en la fuente antes de decidir.',
    footerChartsBefore: 'Los gráficos de precios usan',
    footerChartsLink: 'Lightweight Charts de TradingView',
  },
  en: {
    courseLessons: 'Course lessons',
    lessonDone: 'Lesson completed',
    reference: 'Reference',
    openIndex: 'Open the course index',
    indexTitle: 'Course index',
    indexDescription: 'Go to any lesson.',
    courseProgress: 'Course progress',
    madeBy: 'Made by',
    switchTheme: 'Switch between light and dark theme',
    language: 'Language',
    lessonLabel: 'Lesson',
    pagerLabel: 'Previous and next lesson',
    previous: 'Previous',
    next: 'Next',
    sourcesTitle: 'Sources for this lesson',
    accessed: 'Accessed',
    keyPoints: 'The essentials',
    figureKind: 'Chart',
    markDone: 'Mark as completed',
    progressNote: 'Progress is saved only in this browser.',
    onThisPage: 'In this lesson',
    quizKind: 'Quiz',
    quizTitle: 'Check what you learned',
    quizRetry: 'Try again',
    quizGrading: 'Checking…',
    quizSubmit: 'Check answers',
    quizCorrect: 'Correct.',
    quizWrong: 'Not that one.',
    quizError: 'The quiz could not be checked. Please try again.',
    readoutOpen: 'O',
    readoutHigh: 'H',
    readoutLow: 'L',
    readoutClose: 'C',
    footerDisclaimer:
      'is educational material. It is not financial, legal or tax advice, and it does not recommend buying or selling any instrument. Any investment can lose value.',
    footerReviewed: 'Figures reviewed on',
    footerChanges:
      'Rates, prices and rules change: check the source before you decide.',
    footerChartsBefore: 'Price charts use',
    footerChartsLink: 'TradingView Lightweight Charts',
  },
}
