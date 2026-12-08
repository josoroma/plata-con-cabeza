import type { Metadata } from 'next'

import { CostsSection } from '@/app/(es)/etfs/components/costs-section'
import { DomicileSection } from '@/app/(es)/etfs/components/domicile-section'
import { FamiliesSection } from '@/app/(es)/etfs/components/families-section'
import { IncomeSection } from '@/app/(es)/etfs/components/income-section'
import { PriceSection } from '@/app/(es)/etfs/components/price-section'
import { ReviewSection } from '@/app/(es)/etfs/components/review-section'
import { SheetSection } from '@/app/(es)/etfs/components/sheet-section'
import { WhatSection } from '@/app/(es)/etfs/components/what-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/etfs/constants'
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
