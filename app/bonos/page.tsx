import type { Metadata } from 'next'

import { BondSection } from '@/app/bonos/components/bond-section'
import { CreditSection } from '@/app/bonos/components/credit-section'
import { CurveSection } from '@/app/bonos/components/curve-section'
import { DurationSection } from '@/app/bonos/components/duration-section'
import { InflationSection } from '@/app/bonos/components/inflation-section'
import { OptionsSection } from '@/app/bonos/components/options-section'
import { PriceSection } from '@/app/bonos/components/price-section'
import { ReviewSection } from '@/app/bonos/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/bonos/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Bonos y renta fija',
  description:
    'Qué es un bono, por qué su precio baja cuando suben las tasas, cuánto pesa la duración y cómo comparar CDP, Tesoro Directo y bonos del Tesoro después de impuestos.',
}

const BonosPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <BondSection />
    <PriceSection />
    <DurationSection />
    <CurveSection />
    <CreditSection />
    <InflationSection />
    <OptionsSection />
    <ReviewSection />
  </LessonLayout>
)

export default BonosPage
