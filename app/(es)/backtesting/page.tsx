import type { Metadata } from 'next'

import { CostsSection } from '@/app/(es)/backtesting/components/costs-section'
import { DataSection } from '@/app/(es)/backtesting/components/data-section'
import { HistorySection } from '@/app/(es)/backtesting/components/history-section'
import { MetricsSection } from '@/app/(es)/backtesting/components/metrics-section'
import { ReviewSection } from '@/app/(es)/backtesting/components/review-section'
import { TrialsSection } from '@/app/(es)/backtesting/components/trials-section'
import { ValidationSection } from '@/app/(es)/backtesting/components/validation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/backtesting/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Probar una estrategia sin engañarse',
  description:
    'Cuántos intentos fabrican un ganador falso, qué esconden los datos, cuánto cobran los costos y cuántos años hacen falta para creerle a un resultado.',
}

const BacktestingPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <MetricsSection />
    <TrialsSection />
    <DataSection />
    <CostsSection />
    <ValidationSection />
    <HistorySection />
    <ReviewSection />
  </LessonLayout>
)

export default BacktestingPage
