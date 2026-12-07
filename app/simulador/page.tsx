import type { Metadata } from 'next'

import { JournalSection } from '@/app/simulador/components/journal-section'
import { LimitsSection } from '@/app/simulador/components/limits-section'
import { MethodSection } from '@/app/simulador/components/method-section'
import { MissionsSection } from '@/app/simulador/components/missions-section'
import { ReviewSection } from '@/app/simulador/components/review-section'
import { SimulatorSection } from '@/app/simulador/components/simulator-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/simulador/constants'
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
