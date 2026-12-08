import type { Metadata } from 'next'

import { DisciplineSection } from '@/app/en/gestion-de-riesgo/components/discipline-section'
import { KellySection } from '@/app/en/gestion-de-riesgo/components/kelly-section'
import { LeverageSection } from '@/app/en/gestion-de-riesgo/components/leverage-section'
import { LossesSection } from '@/app/en/gestion-de-riesgo/components/losses-section'
import { ReviewSection } from '@/app/en/gestion-de-riesgo/components/review-section'
import { RiskSection } from '@/app/en/gestion-de-riesgo/components/risk-section'
import { StopSection } from '@/app/en/gestion-de-riesgo/components/stop-section'
import { StreaksSection } from '@/app/en/gestion-de-riesgo/components/streaks-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/gestion-de-riesgo/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Risk management',
  description:
    'How much to risk on each trade, where the stop goes, how losses add up and what leverage does to an account.',
}

const EnglishGestionDeRiesgoPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <RiskSection />
    <StopSection />
    <LossesSection />
    <StreaksSection />
    <LeverageSection />
    <KellySection />
    <DisciplineSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishGestionDeRiesgoPage
