import { GROWTH_START } from '@/app/(es)/constants'
import type { PathStep, ReadingPathView, ResumeView } from '@/app/(es)/types'
import { negativeYears, sp500Returns, worstYear } from '@/app/(es)/utils'
import { READING_PATHS } from '@/app/en/constants'
import type { StatItem } from '@/lib/controls/types'
import { COURSE_REVIEWED } from '@/lib/course/constants'
import {
  findLesson,
  lessonHref,
  lessonsFor,
  progressLabel,
  progressOf,
  totalMinutes,
} from '@/lib/course/utils'
import { annualised, compound } from '@/lib/finance/utils'
import {
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format-en/utils'

export const growthStats = (): StatItem[] => {
  const returns = sp500Returns()
  const growth = compound(returns)
  const worst = worstYear()
  return [
    {
      id: 'final',
      label: 'Final value',
      value: formatDollars(GROWTH_START * growth),
      hint: `From ${formatDollars(GROWTH_START)} at the start`,
      tone: 'accent',
    },
    {
      id: 'rate',
      label: 'Annual return',
      value: formatPercent(annualised(growth, returns.length), 1),
      hint: 'Nominal, in dollars',
    },
    {
      id: 'negative',
      label: 'Negative years',
      value: `${formatNumber(negativeYears())} of ${formatNumber(returns.length)}`,
    },
    {
      id: 'worst',
      label: 'Worst year',
      value: formatSignedPercent(worst.sp500 / 100, 1),
      hint: String(worst.year),
      tone: 'bad',
    },
  ]
}

export const growthReading = () => {
  const returns = sp500Returns()
  const worst = worstYear()
  return `The index multiplied the money by ${formatNumber(compound(returns))} over ${formatNumber(returns.length)} years, and ended ${formatNumber(negativeYears())} of those years in the red. In ${worst.year} it lost ${formatPercent(Math.abs(worst.sp500) / 100, 0)}.`
}

export const courseFacts = (
  sourceCount: number,
  termCount: number,
): StatItem[] => [
  {
    id: 'lessons',
    label: 'Lessons',
    value: formatNumber(lessonsFor('en').length),
    hint: `About ${formatNumber(Math.round(totalMinutes() / 60))} hours of reading and practice`,
  },
  {
    id: 'sources',
    label: 'Sources cited',
    value: formatNumber(sourceCount),
    hint: 'With publication and access dates',
  },
  {
    id: 'terms',
    label: 'Glossary terms',
    value: formatNumber(termCount),
  },
  {
    id: 'reviewed',
    label: 'Figures reviewed',
    value: formatDate(COURSE_REVIEWED),
  },
]

export const pathStep = (slug: string): PathStep => ({
  ...findLesson(slug, 'en'),
  href: lessonHref(slug, 'en'),
})

export const pathViews = (): ReadingPathView[] =>
  READING_PATHS.map(({ lessons, ...path }) => ({
    ...path,
    steps: lessons.map(pathStep),
  }))

export const resumeView = (completed: string[]): ResumeView => {
  const { done, share } = progressOf(completed)
  const next = lessonsFor('en').find(
    (lesson) => !completed.includes(lesson.slug),
  )
  return {
    label: progressLabel(completed, 'en'),
    width: Math.round(share * 100),
    hasStarted: done > 0,
    next: next ? pathStep(next.slug) : null,
  }
}
