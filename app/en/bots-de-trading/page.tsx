import type { Metadata } from 'next'

import { AccessSection } from '@/app/en/bots-de-trading/components/access-section'
import { KeysSection } from '@/app/en/bots-de-trading/components/keys-section'
import { LimitsSection } from '@/app/en/bots-de-trading/components/limits-section'
import { PartsSection } from '@/app/en/bots-de-trading/components/parts-section'
import { RealMarketSection } from '@/app/en/bots-de-trading/components/real-market-section'
import { ReviewSection } from '@/app/en/bots-de-trading/components/review-section'
import { RulesSection } from '@/app/en/bots-de-trading/components/rules-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/bots-de-trading/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Trading bots',
  description:
    'The parts of a bot, the APIs open to Costa Rican residents, the limits that prevent a disaster and the scams that use the word bot.',
}

const EnglishBotsDeTradingPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <PartsSection />
    <AccessSection />
    <LimitsSection />
    <KeysSection />
    <RealMarketSection />
    <RulesSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishBotsDeTradingPage
