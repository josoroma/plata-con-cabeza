import type { Metadata } from 'next'

import { AssumptionsSection } from '@/app/analisis-tecnico/components/assumptions-section'
import { AveragesSection } from '@/app/analisis-tecnico/components/averages-section'
import { CombineSection } from '@/app/analisis-tecnico/components/combine-section'
import { EvidenceSection } from '@/app/analisis-tecnico/components/evidence-section'
import { LevelsSection } from '@/app/analisis-tecnico/components/levels-section'
import { OscillatorsSection } from '@/app/analisis-tecnico/components/oscillators-section'
import { ReviewSection } from '@/app/analisis-tecnico/components/review-section'
import { TrendSection } from '@/app/analisis-tecnico/components/trend-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/analisis-tecnico/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Análisis técnico',
  description:
    'Tendencias, soportes y resistencias, medias móviles y osciladores: qué miden, cuándo fallan y qué queda de las reglas técnicas al contar costos e intentos.',
}

const AnalisisTecnicoPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default AnalisisTecnicoPage
