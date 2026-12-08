import type { Metadata } from 'next'

import { EvidenceSection } from '@/app/(es)/estrategias/components/evidence-section'
import { ExpectancySection } from '@/app/(es)/estrategias/components/expectancy-section'
import { FamiliesSection } from '@/app/(es)/estrategias/components/families-section'
import { OrdersSection } from '@/app/(es)/estrategias/components/orders-section'
import { ReviewSection } from '@/app/(es)/estrategias/components/review-section'
import { RulesSection } from '@/app/(es)/estrategias/components/rules-section'
import { StylesSection } from '@/app/(es)/estrategias/components/styles-section'
import { TestingSection } from '@/app/(es)/estrategias/components/testing-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/estrategias/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Estrategias de trading',
  description:
    'Estilos por plazo, las seis reglas de una estrategia, tipos de orden, esperanza después de costos, cómo probar una regla sin engañarse y lo que dicen los datos sobre quienes operan a corto plazo.',
}

const EstrategiasPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default EstrategiasPage
