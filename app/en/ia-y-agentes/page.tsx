import type { Metadata } from 'next'

import { CostsSection } from '@/app/en/ia-y-agentes/components/costs-section'
import { EvidenceSection } from '@/app/en/ia-y-agentes/components/evidence-section'
import { HarnessSection } from '@/app/en/ia-y-agentes/components/harness-section'
import { InjectionSection } from '@/app/en/ia-y-agentes/components/injection-section'
import { MemorySection } from '@/app/en/ia-y-agentes/components/memory-section'
import { RealMoneySection } from '@/app/en/ia-y-agentes/components/real-money-section'
import { ReviewSection } from '@/app/en/ia-y-agentes/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/ia-y-agentes/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'AI and agents',
  description:
    'What AI has found in markets, why its tests get contaminated by the model’s memory, and how to build a harness in which a person approves every order.',
}

const EnglishIaYAgentesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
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

export default EnglishIaYAgentesPage
