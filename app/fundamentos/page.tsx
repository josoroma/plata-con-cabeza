import type { Metadata } from 'next'

import { CompoundSection } from '@/app/fundamentos/components/compound-section'
import { CurrencySection } from '@/app/fundamentos/components/currency-section'
import { HorizonSection } from '@/app/fundamentos/components/horizon-section'
import { InflationSection } from '@/app/fundamentos/components/inflation-section'
import { OrderSection } from '@/app/fundamentos/components/order-section'
import { ReviewSection } from '@/app/fundamentos/components/review-section'
import { RiskSection } from '@/app/fundamentos/components/risk-section'
import { SpeculationSection } from '@/app/fundamentos/components/speculation-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/fundamentos/constants'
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
