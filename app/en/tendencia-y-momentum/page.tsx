import type { Metadata } from 'next'

import { AccessSection } from '@/app/en/tendencia-y-momentum/components/access-section'
import { BreakoutSection } from '@/app/en/tendencia-y-momentum/components/breakout-section'
import { CenturySection } from '@/app/en/tendencia-y-momentum/components/century-section'
import { CrashesSection } from '@/app/en/tendencia-y-momentum/components/crashes-section'
import { MeasuresSection } from '@/app/en/tendencia-y-momentum/components/measures-section'
import { ReviewSection } from '@/app/en/tendencia-y-momentum/components/review-section'
import { VolatilitySection } from '@/app/en/tendencia-y-momentum/components/volatility-section'
import {
  SECTIONS,
  SLUG,
  SOURCES,
} from '@/app/en/tendencia-y-momentum/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Trend and momentum',
  description:
    'How momentum is measured, what a century of simulations and the live years say, how a channel breakout and volatility scaling work, why momentum crashes in rebounds and how to reach these strategies from Costa Rica.',
}

const EnglishTendenciaYMomentumPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <MeasuresSection />
    <CenturySection />
    <BreakoutSection />
    <VolatilitySection />
    <CrashesSection />
    <AccessSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishTendenciaYMomentumPage
