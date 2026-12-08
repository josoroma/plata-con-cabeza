import type { Metadata } from 'next'

import { AccessSection } from '@/app/(es)/tendencia-y-momentum/components/access-section'
import { BreakoutSection } from '@/app/(es)/tendencia-y-momentum/components/breakout-section'
import { CenturySection } from '@/app/(es)/tendencia-y-momentum/components/century-section'
import { CrashesSection } from '@/app/(es)/tendencia-y-momentum/components/crashes-section'
import { MeasuresSection } from '@/app/(es)/tendencia-y-momentum/components/measures-section'
import { ReviewSection } from '@/app/(es)/tendencia-y-momentum/components/review-section'
import { VolatilitySection } from '@/app/(es)/tendencia-y-momentum/components/volatility-section'
import {
  SECTIONS,
  SLUG,
  SOURCES,
} from '@/app/(es)/tendencia-y-momentum/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Tendencia y momentum',
  description:
    'Cómo se mide el momentum, qué dicen un siglo de simulaciones y los años en vivo, cómo funcionan una ruptura de canal y el ajuste por volatilidad, por qué el momentum se desploma en los rebotes y cómo se llega a estas estrategias desde Costa Rica.',
}

const TendenciaYMomentumPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <MeasuresSection />
    <CenturySection />
    <BreakoutSection />
    <VolatilitySection />
    <CrashesSection />
    <AccessSection />
    <ReviewSection />
  </LessonLayout>
)

export default TendenciaYMomentumPage
