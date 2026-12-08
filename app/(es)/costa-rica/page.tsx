import type { Metadata } from 'next'

import { AbroadSection } from '@/app/(es)/costa-rica/components/abroad-section'
import { ComparisonSection } from '@/app/(es)/costa-rica/components/comparison-section'
import { CurrencySection } from '@/app/(es)/costa-rica/components/currency-section'
import { LocalMenuSection } from '@/app/(es)/costa-rica/components/local-menu-section'
import { ProtectionSection } from '@/app/(es)/costa-rica/components/protection-section'
import { ReviewSection } from '@/app/(es)/costa-rica/components/review-section'
import { SupervisionSection } from '@/app/(es)/costa-rica/components/supervision-section'
import { TaxesSection } from '@/app/(es)/costa-rica/components/taxes-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/costa-rica/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Invertir desde Costa Rica',
  description:
    'Qué se puede comprar aquí, qué se puede comprar afuera y cuánto cuesta cada camino en comisiones, impuestos y tipo de cambio.',
}

const CostaRicaPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <SupervisionSection />
    <LocalMenuSection />
    <ProtectionSection />
    <AbroadSection />
    <TaxesSection />
    <CurrencySection />
    <ComparisonSection />
    <ReviewSection />
  </LessonLayout>
)

export default CostaRicaPage
