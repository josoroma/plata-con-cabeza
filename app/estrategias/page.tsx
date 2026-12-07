import type { Metadata } from 'next'

import { EvidenceSection } from '@/app/estrategias/components/evidence-section'
import { ExpectancySection } from '@/app/estrategias/components/expectancy-section'
import { FamiliesSection } from '@/app/estrategias/components/families-section'
import { OrdersSection } from '@/app/estrategias/components/orders-section'
import { ReviewSection } from '@/app/estrategias/components/review-section'
import { RulesSection } from '@/app/estrategias/components/rules-section'
import { StylesSection } from '@/app/estrategias/components/styles-section'
import { TestingSection } from '@/app/estrategias/components/testing-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/estrategias/constants'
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
