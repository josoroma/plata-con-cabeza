import type { Metadata } from 'next'

import { BuyingSection } from '@/app/en/bitcoin-y-cripto/components/buying-section'
import { CostaRicaSection } from '@/app/en/bitcoin-y-cripto/components/costa-rica-section'
import { IntroSection } from '@/app/en/bitcoin-y-cripto/components/intro-section'
import { KeysSection } from '@/app/en/bitcoin-y-cripto/components/keys-section'
import { MiningSection } from '@/app/en/bitcoin-y-cripto/components/mining-section'
import { OthersSection } from '@/app/en/bitcoin-y-cripto/components/others-section'
import { PriceSection } from '@/app/en/bitcoin-y-cripto/components/price-section'
import { ReviewSection } from '@/app/en/bitcoin-y-cripto/components/review-section'
import { RisksSection } from '@/app/en/bitcoin-y-cripto/components/risks-section'
import { SupplySection } from '@/app/en/bitcoin-y-cripto/components/supply-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/bitcoin-y-cripto/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Bitcoin and crypto',
  description:
    'How Bitcoin works, how its price has behaved, how it is stored, how it is lost and what rules apply in Costa Rica.',
}

const EnglishBitcoinPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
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

export default EnglishBitcoinPage
