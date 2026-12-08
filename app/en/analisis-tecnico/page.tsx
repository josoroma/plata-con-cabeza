import type { Metadata } from 'next'

import { AssumptionsSection } from '@/app/en/analisis-tecnico/components/assumptions-section'
import { AveragesSection } from '@/app/en/analisis-tecnico/components/averages-section'
import { CombineSection } from '@/app/en/analisis-tecnico/components/combine-section'
import { EvidenceSection } from '@/app/en/analisis-tecnico/components/evidence-section'
import { LevelsSection } from '@/app/en/analisis-tecnico/components/levels-section'
import { OscillatorsSection } from '@/app/en/analisis-tecnico/components/oscillators-section'
import { ReviewSection } from '@/app/en/analisis-tecnico/components/review-section'
import { TrendSection } from '@/app/en/analisis-tecnico/components/trend-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/analisis-tecnico/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Technical analysis',
  description:
    'Trends, support and resistance, moving averages and oscillators: what they measure, when they fail and what is left of technical rules once costs and attempts are counted.',
}

const EnglishAnalisisTecnicoPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <AssumptionsSection />
    <TrendSection />
    <LevelsSection />
    <AveragesSection />
    <OscillatorsSection />
    <CombineSection />
    <EvidenceSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishAnalisisTecnicoPage
