import type { Metadata } from 'next'

import { CostsSection } from '@/app/(es)/ia-y-agentes/components/costs-section'
import { EvidenceSection } from '@/app/(es)/ia-y-agentes/components/evidence-section'
import { HarnessSection } from '@/app/(es)/ia-y-agentes/components/harness-section'
import { InjectionSection } from '@/app/(es)/ia-y-agentes/components/injection-section'
import { MemorySection } from '@/app/(es)/ia-y-agentes/components/memory-section'
import { RealMoneySection } from '@/app/(es)/ia-y-agentes/components/real-money-section'
import { ReviewSection } from '@/app/(es)/ia-y-agentes/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/ia-y-agentes/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'IA y agentes',
  description:
    'Qué encontró la IA en los mercados, por qué sus pruebas se contaminan con la memoria del modelo y cómo armar un harness en el que una persona aprueba cada orden.',
}

const IaYAgentesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <EvidenceSection />
    <MemorySection />
    <RealMoneySection />
    <HarnessSection />
    <InjectionSection />
    <CostsSection />
    <ReviewSection />
  </LessonLayout>
)

export default IaYAgentesPage
