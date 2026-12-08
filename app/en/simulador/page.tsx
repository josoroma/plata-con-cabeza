import type { Metadata } from 'next'

import { JournalSection } from '@/app/en/simulador/components/journal-section'
import { LimitsSection } from '@/app/en/simulador/components/limits-section'
import { MethodSection } from '@/app/en/simulador/components/method-section'
import { MissionsSection } from '@/app/en/simulador/components/missions-section'
import { ReviewSection } from '@/app/en/simulador/components/review-section'
import { SimulatorSection } from '@/app/en/simulador/components/simulator-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/simulador/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Trading simulator',
  description:
    'A practice market with play money: decide on the closed candle, enter on the next one, work out the size from the stop and review the journal in R.',
}

const EnglishSimuladorPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <MethodSection />
    <SimulatorSection />
    <JournalSection />
    <LimitsSection />
    <MissionsSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishSimuladorPage
