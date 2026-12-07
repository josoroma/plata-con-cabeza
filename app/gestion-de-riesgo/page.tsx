import type { Metadata } from 'next'

import { DisciplineSection } from '@/app/gestion-de-riesgo/components/discipline-section'
import { KellySection } from '@/app/gestion-de-riesgo/components/kelly-section'
import { LeverageSection } from '@/app/gestion-de-riesgo/components/leverage-section'
import { LossesSection } from '@/app/gestion-de-riesgo/components/losses-section'
import { ReviewSection } from '@/app/gestion-de-riesgo/components/review-section'
import { RiskSection } from '@/app/gestion-de-riesgo/components/risk-section'
import { StopSection } from '@/app/gestion-de-riesgo/components/stop-section'
import { StreaksSection } from '@/app/gestion-de-riesgo/components/streaks-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/gestion-de-riesgo/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Gestión de riesgo',
  description:
    'Cuánto arriesgar en cada operación, dónde va el stop, cómo se acumulan las pérdidas y qué hace el apalancamiento con una cuenta.',
}

const GestionDeRiesgoPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default GestionDeRiesgoPage
