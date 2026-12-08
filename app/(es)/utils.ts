import { GROWTH_START, READING_PATHS } from '@/app/(es)/constants'
import type { PathStep, ReadingPathView, ResumeView } from '@/app/(es)/types'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import { COURSE_REVIEWED, LESSONS } from '@/lib/course/constants'
import {
  findLesson,
  lessonHref,
  progressLabel,
  progressOf,
  totalMinutes,
} from '@/lib/course/utils'
import { ANNUAL_RETURNS } from '@/lib/data/constants'
import { annualised, compound, growthPath } from '@/lib/finance/utils'
import {
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format/utils'

export const sp500Returns = () => ANNUAL_RETURNS.map((row) => row.sp500)

/** GROWTH_START dollars followed year by year through the S&P 500. */
export const growthData = (): ChartDatum[] =>
  growthPath(sp500Returns(), GROWTH_START).map((value, index) => ({
    year: ANNUAL_RETURNS[0].year - 1 + index,
    value,
  }))

export const worstYear = () =>
  ANNUAL_RETURNS.reduce((worst, row) => (row.sp500 < worst.sp500 ? row : worst))

export const negativeYears = () =>
  ANNUAL_RETURNS.filter((row) => row.sp500 < 0).length

export const growthStats = (): StatItem[] => {
  const returns = sp500Returns()
  const growth = compound(returns)
  const worst = worstYear()
  return [
    {
      id: 'final',
      label: 'Valor final',
      value: formatDollars(GROWTH_START * growth),
      hint: `De ${formatDollars(GROWTH_START)} iniciales`,
      tone: 'accent',
    },
    {
      id: 'rate',
      label: 'Rendimiento anual',
      value: formatPercent(annualised(growth, returns.length), 1),
      hint: 'Nominal, en dólares',
    },
    {
      id: 'negative',
      label: 'Años negativos',
      value: `${formatNumber(negativeYears())} de ${formatNumber(returns.length)}`,
    },
    {
      id: 'worst',
      label: 'Peor año',
      value: formatSignedPercent(worst.sp500 / 100, 1),
      hint: String(worst.year),
      tone: 'bad',
    },
  ]
}

export const growthReading = () => {
  const returns = sp500Returns()
  const worst = worstYear()
  return `El índice multiplicó la plata por ${formatNumber(compound(returns))} en ${formatNumber(returns.length)} años, y en ${formatNumber(negativeYears())} de esos años terminó en negativo. En ${worst.year} perdió ${formatPercent(Math.abs(worst.sp500) / 100, 0)}.`
}

export const courseFacts = (
  sourceCount: number,
  termCount: number,
): StatItem[] => [
  {
    id: 'lessons',
    label: 'Lecciones',
    value: formatNumber(LESSONS.length),
    hint: `Unas ${formatNumber(Math.round(totalMinutes() / 60))} horas de lectura y práctica`,
  },
  {
    id: 'sources',
    label: 'Fuentes citadas',
    value: formatNumber(sourceCount),
    hint: 'Con fecha de publicación y de consulta',
  },
  {
    id: 'terms',
    label: 'Términos en el glosario',
    value: formatNumber(termCount),
  },
  {
    id: 'reviewed',
    label: 'Cifras revisadas',
    value: formatDate(COURSE_REVIEWED),
  },
]

export const pathStep = (slug: string): PathStep => ({
  ...findLesson(slug),
  href: lessonHref(slug),
})

export const pathViews = (): ReadingPathView[] =>
  READING_PATHS.map(({ lessons, ...path }) => ({
    ...path,
    steps: lessons.map(pathStep),
  }))

export const resumeView = (completed: string[]): ResumeView => {
  const { done, share } = progressOf(completed)
  const next = LESSONS.find((lesson) => !completed.includes(lesson.slug))
  return {
    label: progressLabel(completed),
    width: Math.round(share * 100),
    hasStarted: done > 0,
    next: next ? pathStep(next.slug) : null,
  }
}
