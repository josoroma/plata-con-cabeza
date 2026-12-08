import type { Metadata } from 'next'

import { AnatomySection } from '@/app/(es)/velas/components/anatomy-section'
import { ContextSection } from '@/app/(es)/velas/components/context-section'
import { EvidenceSection } from '@/app/(es)/velas/components/evidence-section'
import { PatternsSection } from '@/app/(es)/velas/components/patterns-section'
import { PracticeSection } from '@/app/(es)/velas/components/practice-section'
import { ReviewSection } from '@/app/(es)/velas/components/review-section'
import { TimeframeSection } from '@/app/(es)/velas/components/timeframe-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/velas/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Velas japonesas',
  description:
    'Cómo leer una vela, los catorce patrones más usados y qué dice la evidencia sobre operar con ellos.',
}

const VelasPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default VelasPage
