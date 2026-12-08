import type { Metadata } from 'next'

import { CompoundSection } from '@/app/en/fundamentos/components/compound-section'
import { CurrencySection } from '@/app/en/fundamentos/components/currency-section'
import { HorizonSection } from '@/app/en/fundamentos/components/horizon-section'
import { InflationSection } from '@/app/en/fundamentos/components/inflation-section'
import { OrderSection } from '@/app/en/fundamentos/components/order-section'
import { ReviewSection } from '@/app/en/fundamentos/components/review-section'
import { RiskSection } from '@/app/en/fundamentos/components/risk-section'
import { SpeculationSection } from '@/app/en/fundamentos/components/speculation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/fundamentos/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Before you invest',
  description:
    'Why idle money loses value, what comes before investing, how time, risk, time horizon and currency weigh in, and how investing, trading and betting differ.',
}

const EnglishFundamentosPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <InflationSection />
    <OrderSection />
    <CompoundSection />
    <RiskSection />
    <HorizonSection />
    <CurrencySection />
    <SpeculationSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishFundamentosPage
