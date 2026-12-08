import type { Metadata } from 'next'

import { AnatomySection } from '@/app/en/velas/components/anatomy-section'
import { ContextSection } from '@/app/en/velas/components/context-section'
import { EvidenceSection } from '@/app/en/velas/components/evidence-section'
import { PatternsSection } from '@/app/en/velas/components/patterns-section'
import { PracticeSection } from '@/app/en/velas/components/practice-section'
import { ReviewSection } from '@/app/en/velas/components/review-section'
import { TimeframeSection } from '@/app/en/velas/components/timeframe-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/velas/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Candlestick charts',
  description:
    'How to read a candle, the fourteen most common patterns, and what the evidence says about trading them.',
}

const EnglishVelasPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <AnatomySection />
    <TimeframeSection />
    <PatternsSection />
    <ContextSection />
    <EvidenceSection />
    <PracticeSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishVelasPage
