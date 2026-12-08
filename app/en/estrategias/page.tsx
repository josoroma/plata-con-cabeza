import type { Metadata } from 'next'

import { EvidenceSection } from '@/app/en/estrategias/components/evidence-section'
import { ExpectancySection } from '@/app/en/estrategias/components/expectancy-section'
import { FamiliesSection } from '@/app/en/estrategias/components/families-section'
import { OrdersSection } from '@/app/en/estrategias/components/orders-section'
import { ReviewSection } from '@/app/en/estrategias/components/review-section'
import { RulesSection } from '@/app/en/estrategias/components/rules-section'
import { StylesSection } from '@/app/en/estrategias/components/styles-section'
import { TestingSection } from '@/app/en/estrategias/components/testing-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/estrategias/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Trading strategies',
  description:
    'Styles by holding period, the six rules of a strategy, order types, expectancy after costs, how to test a rule without fooling yourself and what the data say about short-term traders.',
}

const EnglishEstrategiasPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <StylesSection />
    <RulesSection />
    <FamiliesSection />
    <OrdersSection />
    <ExpectancySection />
    <TestingSection />
    <EvidenceSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishEstrategiasPage
