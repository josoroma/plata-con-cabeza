import type { Metadata } from 'next'

import { JournalSection } from '@/app/(es)/simulador/components/journal-section'
import { LimitsSection } from '@/app/(es)/simulador/components/limits-section'
import { MethodSection } from '@/app/(es)/simulador/components/method-section'
import { MissionsSection } from '@/app/(es)/simulador/components/missions-section'
import { ReviewSection } from '@/app/(es)/simulador/components/review-section'
import { SimulatorSection } from '@/app/(es)/simulador/components/simulator-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/simulador/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Simulador de trading',
  description:
    'Un mercado de práctica con plata de mentira: decida con la vela cerrada, entre en la siguiente, calcule el tamaño desde el stop y revise la bitácora en R.',
}

const SimuladorPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <MethodSection />
    <SimulatorSection />
    <JournalSection />
    <LimitsSection />
    <MissionsSection />
    <ReviewSection />
  </LessonLayout>
)

export default SimuladorPage
