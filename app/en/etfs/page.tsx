import type { Metadata } from 'next'

import { CostsSection } from '@/app/en/etfs/components/costs-section'
import { DomicileSection } from '@/app/en/etfs/components/domicile-section'
import { FamiliesSection } from '@/app/en/etfs/components/families-section'
import { IncomeSection } from '@/app/en/etfs/components/income-section'
import { PriceSection } from '@/app/en/etfs/components/price-section'
import { ReviewSection } from '@/app/en/etfs/components/review-section'
import { SheetSection } from '@/app/en/etfs/components/sheet-section'
import { WhatSection } from '@/app/en/etfs/components/what-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/etfs/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'ETFs: a whole market in one security',
  description:
    'What an ETF is, how it tracks its basket, what it costs and what changes between a US fund and an Irish one for someone who lives in Costa Rica.',
}

const EnglishEtfsPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <WhatSection />
    <PriceSection />
    <CostsSection />
    <IncomeSection />
    <DomicileSection />
    <FamiliesSection />
    <SheetSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishEtfsPage
