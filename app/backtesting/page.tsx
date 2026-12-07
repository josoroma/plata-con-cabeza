import type { Metadata } from 'next'

import { CostsSection } from '@/app/backtesting/components/costs-section'
import { DataSection } from '@/app/backtesting/components/data-section'
import { HistorySection } from '@/app/backtesting/components/history-section'
import { MetricsSection } from '@/app/backtesting/components/metrics-section'
import { ReviewSection } from '@/app/backtesting/components/review-section'
import { TrialsSection } from '@/app/backtesting/components/trials-section'
import { ValidationSection } from '@/app/backtesting/components/validation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/backtesting/constants'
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
