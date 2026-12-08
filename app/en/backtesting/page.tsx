import type { Metadata } from 'next'

import { CostsSection } from '@/app/en/backtesting/components/costs-section'
import { DataSection } from '@/app/en/backtesting/components/data-section'
import { HistorySection } from '@/app/en/backtesting/components/history-section'
import { MetricsSection } from '@/app/en/backtesting/components/metrics-section'
import { ReviewSection } from '@/app/en/backtesting/components/review-section'
import { TrialsSection } from '@/app/en/backtesting/components/trials-section'
import { ValidationSection } from '@/app/en/backtesting/components/validation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/backtesting/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Testing a strategy without fooling yourself',
  description:
    'How many attempts produce a false winner, what the data hides, how much costs take and how many years it takes to believe a result.',
}

const EnglishBacktestingPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <MetricsSection />
    <TrialsSection />
    <DataSection />
    <CostsSection />
    <ValidationSection />
    <HistorySection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishBacktestingPage
