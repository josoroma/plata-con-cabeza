import type { Metadata } from 'next'

import { BuyingSection } from '@/app/(es)/bitcoin-y-cripto/components/buying-section'
import { CostaRicaSection } from '@/app/(es)/bitcoin-y-cripto/components/costa-rica-section'
import { IntroSection } from '@/app/(es)/bitcoin-y-cripto/components/intro-section'
import { KeysSection } from '@/app/(es)/bitcoin-y-cripto/components/keys-section'
import { MiningSection } from '@/app/(es)/bitcoin-y-cripto/components/mining-section'
import { OthersSection } from '@/app/(es)/bitcoin-y-cripto/components/others-section'
import { PriceSection } from '@/app/(es)/bitcoin-y-cripto/components/price-section'
import { ReviewSection } from '@/app/(es)/bitcoin-y-cripto/components/review-section'
import { RisksSection } from '@/app/(es)/bitcoin-y-cripto/components/risks-section'
import { SupplySection } from '@/app/(es)/bitcoin-y-cripto/components/supply-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/bitcoin-y-cripto/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Bitcoin y cripto',
  description:
    'Cómo funciona Bitcoin, cómo se ha comportado su precio, cómo se guarda, cómo se pierde y qué reglas aplican en Costa Rica.',
}

const BitcoinPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <IntroSection />
    <SupplySection />
    <MiningSection />
    <KeysSection />
    <PriceSection />
    <BuyingSection />
    <OthersSection />
    <RisksSection />
    <CostaRicaSection />
    <ReviewSection />
  </LessonLayout>
)

export default BitcoinPage
