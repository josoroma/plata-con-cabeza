import type { Metadata } from 'next'

import { BondSection } from '@/app/en/bonos/components/bond-section'
import { CreditSection } from '@/app/en/bonos/components/credit-section'
import { CurveSection } from '@/app/en/bonos/components/curve-section'
import { DurationSection } from '@/app/en/bonos/components/duration-section'
import { InflationSection } from '@/app/en/bonos/components/inflation-section'
import { OptionsSection } from '@/app/en/bonos/components/options-section'
import { PriceSection } from '@/app/en/bonos/components/price-section'
import { ReviewSection } from '@/app/en/bonos/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/bonos/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Bonds and fixed income',
  description:
    'What a bond is, why its price falls when rates rise, how much duration weighs, and how to compare CDPs, Tesoro Directo and Treasury bonds after tax.',
}

const EnglishBonosPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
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

export default EnglishBonosPage
