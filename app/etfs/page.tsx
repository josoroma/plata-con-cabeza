import type { Metadata } from 'next'

import { CostsSection } from '@/app/etfs/components/costs-section'
import { DomicileSection } from '@/app/etfs/components/domicile-section'
import { FamiliesSection } from '@/app/etfs/components/families-section'
import { IncomeSection } from '@/app/etfs/components/income-section'
import { PriceSection } from '@/app/etfs/components/price-section'
import { ReviewSection } from '@/app/etfs/components/review-section'
import { SheetSection } from '@/app/etfs/components/sheet-section'
import { WhatSection } from '@/app/etfs/components/what-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/etfs/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'ETF: un mercado en un solo título',
  description:
    'Qué es un ETF, cómo sigue a su canasta, cuánto cuesta y qué cambia entre un fondo de Estados Unidos y uno irlandés para quien vive en Costa Rica.',
}

const EtfsPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default EtfsPage
