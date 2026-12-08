import type { Metadata } from 'next'

import { CompoundSection } from '@/app/(es)/fundamentos/components/compound-section'
import { CurrencySection } from '@/app/(es)/fundamentos/components/currency-section'
import { HorizonSection } from '@/app/(es)/fundamentos/components/horizon-section'
import { InflationSection } from '@/app/(es)/fundamentos/components/inflation-section'
import { OrderSection } from '@/app/(es)/fundamentos/components/order-section'
import { ReviewSection } from '@/app/(es)/fundamentos/components/review-section'
import { RiskSection } from '@/app/(es)/fundamentos/components/risk-section'
import { SpeculationSection } from '@/app/(es)/fundamentos/components/speculation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/fundamentos/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Antes de invertir',
  description:
    'Por qué la plata quieta pierde valor, qué va antes de invertir, cómo pesan el tiempo, el riesgo, el plazo y la moneda, y en qué se diferencian invertir, hacer trading y apostar.',
}

const FundamentosPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <InflationSection />
    <OrderSection />
    <CompoundSection />
    <RiskSection />
    <HorizonSection />
    <CurrencySection />
    <SpeculationSection />
    <ReviewSection />
  </LessonLayout>
)

export default FundamentosPage
