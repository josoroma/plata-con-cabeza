import type { Metadata } from 'next'

import { AbroadSection } from '@/app/en/costa-rica/components/abroad-section'
import { ComparisonSection } from '@/app/en/costa-rica/components/comparison-section'
import { CurrencySection } from '@/app/en/costa-rica/components/currency-section'
import { LocalMenuSection } from '@/app/en/costa-rica/components/local-menu-section'
import { ProtectionSection } from '@/app/en/costa-rica/components/protection-section'
import { ReviewSection } from '@/app/en/costa-rica/components/review-section'
import { SupervisionSection } from '@/app/en/costa-rica/components/supervision-section'
import { TaxesSection } from '@/app/en/costa-rica/components/taxes-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/costa-rica/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Investing from Costa Rica',
  description:
    'What you can buy here, what you can buy abroad, and what each route costs in fees, taxes and the exchange rate.',
}

const EnglishCostaRicaPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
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

export default EnglishCostaRicaPage
