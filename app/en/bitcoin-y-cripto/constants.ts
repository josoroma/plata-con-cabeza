import type {
  CostFieldId,
  DcaFieldId,
  DcaStart,
  Detail,
  Fields,
  HistoryMode,
  HistoryView,
  ImpactFieldId,
  MiningFieldId,
  MiningPayload,
  SupplyFieldId,
  VerdictRound,
} from '@/app/(es)/bitcoin-y-cripto/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES_EN } from '@/lib/data/constants'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bitcoin-y-cripto'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'que-es', title: 'A ledger nobody controls' },
  { id: 'oferta', title: 'A supply written into the code' },
  { id: 'mineria', title: 'How a block gets closed' },
  { id: 'llaves', title: 'Who holds the keys' },
  { id: 'precio', title: 'A price that often falls by half' },
  { id: 'comprar', title: 'Buying a little at a time, and how much to hold' },
  { id: 'otras', title: 'Ether, stablecoins and thousands of tokens' },
  { id: 'riesgos', title: 'How the money gets lost' },
  { id: 'costa-rica', title: 'Crypto from Costa Rica' },
  { id: 'repaso', title: 'Review' },
]

/* ── Supply schedule ───────────────────────────────────────────────────── */

export const SUPPLY_FIELDS: Fields<SupplyFieldId> = [
  {
    id: 'year',
    label: 'Year',
    min: 2010,
    max: 2060,
    step: 1,
    initial: 2026,
    format: 'year',
  },
]

export const SUPPLY_SERIES: ChartSeries[] = [
  {
    key: 'supply',
    label: 'Millions of BTC issued',
    color: 'btc',
    kind: 'area',
  },
]

/* ── Mining demo ───────────────────────────────────────────────────────── */

/** The English block contents; the toy block hashes the text shown here. */
export const MINING_PAYLOADS: MiningPayload[] = [
  { value: 'original', label: 'Original', text: 'Ana pays 0.010 BTC to Luis' },
  {
    value: 'monto',
    label: 'Amount altered',
    text: 'Ana pays 9.010 BTC to Luis',
  },
  {
    value: 'destino',
    label: 'Another recipient',
    text: 'Ana pays 0.010 BTC to Eva',
  },
]

export const MINING_FIELDS: Fields<MiningFieldId> = [
  {
    id: 'difficulty',
    label: 'Difficulty (zeros at the start of the hash)',
    min: 1,
    max: 4,
    step: 1,
    initial: 3,
    format: 'number',
  },
]

/* ── Custody ───────────────────────────────────────────────────────────── */

export const CUSTODY_OPTIONS: ChoiceOption[] = [
  { value: 'exchange', label: 'On the platform' },
  { value: 'app', label: 'Phone wallet' },
  { value: 'hardware', label: 'Hardware wallet' },
  { value: 'etf', label: 'ETF at a broker' },
]

export const CUSTODY_DETAILS: Record<string, Detail> = {
  exchange: {
    stats: [
      { id: 'keys', label: 'Holds the keys', value: 'The platform' },
      {
        id: 'recovery',
        label: 'If you forget the password',
        value: 'Support',
        hint: 'With identity verification',
      },
      { id: 'cost', label: 'Cost', value: 'Trading fee' },
    ],
    rows: [
      {
        id: 'own',
        label: 'What you have',
        text: 'A balance in the company’s database. It is a promise to pay, not coins in your name on the network.',
      },
      {
        id: 'lose',
        label: 'How it gets lost',
        text: 'Bankruptcy, fraud or theft at the platform, frozen withdrawals, or someone who gets into your account with a leaked password or a duplicate of your phone line (a SIM swap).',
      },
      {
        id: 'reduce',
        label: 'What lowers the risk',
        text: 'A password used nowhere else, a second factor through an app instead of SMS, an allow-list of withdrawal addresses, and leaving there only what you are going to trade.',
      },
    ],
    reading:
      'It is the most convenient way to buy and sell. In exchange, you depend on the company staying in business and paying.',
  },
  app: {
    stats: [
      { id: 'keys', label: 'Holds the keys', value: 'You' },
      {
        id: 'recovery',
        label: 'If you lose the phone',
        value: 'Seed phrase',
        hint: 'Without the phrase there is no recovery',
      },
      { id: 'cost', label: 'Cost', value: 'Network fee' },
    ],
    rows: [
      {
        id: 'own',
        label: 'What you have',
        text: 'The keys, stored on a device that is connected to the internet most of the time.',
      },
      {
        id: 'lose',
        label: 'How it gets lost',
        text: 'Fake apps, malware, pages that ask for the seed phrase, or a lost phone with no backup of the phrase.',
      },
      {
        id: 'reduce',
        label: 'What lowers the risk',
        text: 'Download the wallet from the official site, write the phrase down on paper and never type it into a web page, a chat or a photo.',
      },
    ],
    reading:
      'It works for small amounts and frequent payments. Nobody can freeze your balance, and nobody can give it back if you hand over the phrase.',
  },
  hardware: {
    stats: [
      { id: 'keys', label: 'Holds the keys', value: 'You' },
      {
        id: 'recovery',
        label: 'If the device breaks',
        value: 'Seed phrase',
        hint: 'It can be restored on another device',
      },
      {
        id: 'cost',
        label: 'Cost',
        value: 'From ₡29,200',
        hint: 'List price as of December 6, 2026',
      },
    ],
    rows: [
      {
        id: 'own',
        label: 'What you have',
        text: 'The keys, inside a device that signs transactions without exposing them to the computer or the phone.',
      },
      {
        id: 'lose',
        label: 'How it gets lost',
        text: 'Losing both the phrase and the device, keeping the phrase in a photo or in the cloud, buying the device from a reseller, or approving a transaction without reading the screen.',
      },
      {
        id: 'reduce',
        label: 'What lowers the risk',
        text: 'Buy from the manufacturer, keep the phrase on paper or metal in two places, and check the address and the amount on the device’s screen before signing.',
      },
    ],
    reading:
      'It is the standard for savings that will not be moved. Security then depends on how you store twelve or twenty-four words.',
  },
  etf: {
    stats: [
      { id: 'keys', label: 'Holds the keys', value: 'The fund’s custodian' },
      {
        id: 'recovery',
        label: 'If you forget the password',
        value: 'Broker support',
      },
      {
        id: 'cost',
        label: 'Cost',
        value: '0.25% a year',
        hint: 'Fee of the largest fund, plus the broker’s fees',
      },
    ],
    rows: [
      {
        id: 'own',
        label: 'What you have',
        text: 'Shares in a fund that buys bitcoin. You cannot withdraw coins or use them to pay.',
      },
      {
        id: 'lose',
        label: 'How it gets lost',
        text: 'The same as with the coins when the price falls. Also, the fund only trades during market hours, while bitcoin moves every day.',
      },
      {
        id: 'reduce',
        label: 'What to keep in mind',
        text: 'Funds domiciled in the United States count as assets located there. Lessons 2 and 4 explain what that means for a resident of Costa Rica.',
      },
    ],
    reading:
      'It swaps the risk of keeping keys for that of a regulated fund and broker. The price risk is the same.',
  },
}

/* ── Address drill ─────────────────────────────────────────────────────── */

export const ADDRESS_ROUNDS: VerdictRound[] = [
  {
    id: 'a1',
    prompt: 'You copied the first one. The wallet shows the second.',
    lines: [
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
    ],
    truth: true,
    explanation:
      'They match character by character. Checking the whole address takes ten seconds and is the only check that works.',
  },
  {
    id: 'a2',
    prompt: 'An address that looks like yours shows up in your history.',
    lines: [
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
      'bc1q7k2m4rd9s0lhc6va3tj8wnfy5upe2zx7gq4mxe',
    ],
    truth: false,
    explanation:
      'It starts and ends the same, but the middle is different. That is how address poisoning works: someone sends you a tiny amount from a similar address so that you copy it from your history.',
  },
  {
    id: 'a3',
    prompt: 'You pasted the address from the clipboard.',
    lines: [
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
    ],
    truth: true,
    explanation:
      'It is the same. Some malware swaps what you copied to the clipboard, so you have to compare every time, even though it almost always matches.',
  },
  {
    id: 'a4',
    prompt: 'The payment page shows a QR code and this address below it.',
    lines: [
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tm',
    ],
    truth: false,
    explanation:
      'Only the last character changes. A transfer to a wrong address cannot be reversed, and there is nobody to complain to.',
  },
  {
    id: 'a5',
    prompt: 'Someone forwarded you the address in a chat.',
    lines: [
      'bc1q0vc6n2xj8fz4ey7sw3adh5tkr9upgml0c5d8ra',
      'bc1q0vc6n2xj8fz4ey7sw3abh5tkr9upgml0c5d8ra',
    ],
    truth: false,
    explanation:
      'One letter in the middle changes. For large amounts, send a small test first and confirm with the recipient that it arrived.',
  },
]

/* ── Price history ─────────────────────────────────────────────────────── */

export const HISTORY_OPTIONS: ChoiceOption<HistoryMode>[] = [
  { value: 'rendimiento', label: 'Return' },
  { value: 'volatilidad', label: 'Volatility' },
  { value: 'correlacion', label: 'Correlation' },
]

export const HISTORY_VIEWS: Record<HistoryMode, Omit<HistoryView, 'data'>> = {
  rendimiento: {
    series: [
      { key: 'btc', label: 'Bitcoin', color: 'btc' },
      { key: 'nasdaq', label: 'Nasdaq-100', color: 'alt' },
    ],
    format: 'signed-percent',
    label:
      'Calendar-year return of bitcoin and the Nasdaq-100, from 2018 to 2026',
    reading:
      'Counting 2026 through December 6, bitcoin had four negative years out of nine, three of them with losses close to or above half. The Nasdaq-100, already a volatile index, had two. Bitcoin’s good years were also much bigger.',
  },
  volatilidad: {
    series: [
      { key: 'btc', label: 'Bitcoin', color: 'btc' },
      { key: 'nasdaq', label: 'Nasdaq-100', color: 'alt' },
    ],
    format: 'percent',
    label:
      'Annualised volatility of bitcoin and the Nasdaq-100 by year, from 2018 to 2026',
    reading:
      'Bitcoin’s volatility has come down over the years, but it is still two to four times that of the Nasdaq-100. An annual volatility of 50% is equivalent to typical daily moves of about 3%.',
  },
  correlacion: {
    series: [{ key: 'btc', label: 'Bitcoin and Nasdaq-100', color: 'signal' }],
    format: 'decimal',
    label:
      'Correlation between the daily returns of bitcoin and the Nasdaq-100 by year',
    reading:
      'Before 2020, bitcoin moved with almost no relation to the stock market. Since then the correlation has risen, and it was higher in the years of stress: 2020, 2022, 2025 and 2026. When stocks fell hard, bitcoin fell with them.',
  },
}

/* ── Drawdowns ─────────────────────────────────────────────────────────── */

export const DRAWDOWN_OPTIONS: ChoiceOption[] = [
  { value: 'd2011', label: '2011' },
  { value: 'd2013', label: 'April 2013' },
  { value: 'd2014', label: '2013–2015' },
  { value: 'd2018', label: '2017–2018' },
  { value: 'd2021', label: 'Mid-2021' },
  { value: 'd2022', label: '2021–2022' },
  { value: 'd2026', label: '2025–2026' },
]

export const DRAWDOWN_DETAILS: Record<string, Detail> = {
  d2011: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−93.2%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '164 days' },
      { id: 'back', label: 'To regain the peak', value: '630 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+1,371%' },
    ],
    rows: [
      { id: 'peak', label: 'Peak', text: '$33.80 on June 11, 2011' },
      {
        id: 'trough',
        label: 'Low',
        text: '$2.30 on November 22, 2011',
      },
      { id: 'recovered', label: 'Recovered', text: 'On March 2, 2013' },
    ],
    reading:
      'The first big fall happened when almost nobody owned bitcoin. Prices from those years come from daily averages and are less precise.',
  },
  d2013: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−70.6%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '7 days' },
      { id: 'back', label: 'To regain the peak', value: '210 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+240%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$231.05 on April 10, 2013',
      },
      {
        id: 'trough',
        label: 'Low',
        text: '$68.00 on April 17, 2013',
      },
      { id: 'recovered', label: 'Recovered', text: 'On November 6, 2013' },
    ],
    reading:
      'Seven days were enough to lose seven of every ten dollars. Bitcoin’s falls do not always leave time to think.',
  },
  d2014: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−84.9%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '406 days' },
      { id: 'back', label: 'To regain the peak', value: '1,176 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+562%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$1,136.90 on December 5, 2013',
      },
      {
        id: 'trough',
        label: 'Low',
        text: '$172.00 on January 15, 2015',
      },
      { id: 'recovered', label: 'Recovered', text: 'On February 23, 2017' },
    ],
    reading:
      'In the middle of this fall Mt. Gox went bankrupt, the platform where most bitcoins were traded. Whoever bought at the peak waited more than three years.',
  },
  d2018: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−83.8%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '364 days' },
      { id: 'back', label: 'To regain the peak', value: '1,080 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+517%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$19,650 on December 16, 2017',
      },
      {
        id: 'trough',
        label: 'Low',
        text: '$3,183 on December 15, 2018',
      },
      {
        id: 'recovered',
        label: 'Recovered',
        text: 'On November 30, 2020',
      },
    ],
    reading:
      'The 2017 boom drew millions of new buyers near the peak. It took them almost three years to see that price again.',
  },
  d2021: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−53.1%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '98 days' },
      { id: 'back', label: 'To regain the peak', value: '189 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+113%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$63,588 on April 13, 2021',
      },
      {
        id: 'trough',
        label: 'Low',
        text: '$29,796 on July 20, 2021',
      },
      { id: 'recovered', label: 'Recovered', text: 'On October 19, 2021' },
    ],
    reading:
      'A fall by half within a year that ended with a gain. In bitcoin, losing 50% does not mean the bull cycle is over.',
  },
  d2022: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−76.7%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '378 days' },
      { id: 'back', label: 'To regain the peak', value: '847 days' },
      { id: 'gain', label: 'Rise needed to get back', value: '+329%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$67,555 on November 8, 2021',
      },
      {
        id: 'trough',
        label: 'Low',
        text: '$15,760 on November 21, 2022',
      },
      { id: 'recovered', label: 'Recovered', text: 'On March 4, 2024' },
    ],
    reading:
      'The low came ten days after the bankruptcy of FTX. Terra, Celsius and Three Arrows had collapsed before it: the fall in the price and the bankruptcies fed on each other.',
  },
  d2026: {
    stats: [
      { id: 'depth', label: 'Fall', value: '−65.5%', tone: 'bad' },
      { id: 'down', label: 'To the low', value: '425 days' },
      {
        id: 'back',
        label: 'To regain the peak',
        value: 'Not recovered',
      },
      { id: 'gain', label: 'Rise needed to get back', value: '+190%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Peak',
        text: '$124,720 on October 6, 2025',
      },
      {
        id: 'trough',
        label: 'Low so far',
        text: '$43,023 on December 5, 2026',
      },
      {
        id: 'recovered',
        label: 'Recovered',
        text: 'No, as of December 6, 2026',
      },
    ],
    reading:
      'It is the fall under way as this lesson is written, and nobody knows whether it has hit bottom. The three falls of more than 75% since 2013 took between 2.3 and 3.2 years to recover, which guarantees nothing about this one.',
  },
}

/* ── Periodic purchases ────────────────────────────────────────────────── */

/** The same plans as the Spanish edition, with English month labels. */
export const DCA_STARTS: DcaStart[] = [
  {
    id: 'dic-2017',
    label: 'Dec 2017',
    when: 'December 2017',
    purchases: 109,
    invested: 10_900,
    value: 31_446,
    lumpGain: 336,
  },
  {
    id: 'ene-2019',
    label: 'Jan 2019',
    when: 'January 2019',
    purchases: 96,
    invested: 9600,
    value: 23_216,
    lumpGain: 1138,
  },
  {
    id: 'ene-2020',
    label: 'Jan 2020',
    when: 'January 2020',
    purchases: 84,
    invested: 8400,
    value: 13_661,
    lumpGain: 560,
  },
  {
    id: 'ene-2021',
    label: 'Jan 2021',
    when: 'January 2021',
    purchases: 72,
    invested: 7200,
    value: 7878,
    lumpGain: 61,
  },
  {
    id: 'nov-2021',
    label: 'Nov 2021',
    when: 'November 2021',
    purchases: 62,
    invested: 6200,
    value: 6733,
    lumpGain: -22,
  },
  {
    id: 'ene-2022',
    label: 'Jan 2022',
    when: 'January 2022',
    purchases: 60,
    invested: 6000,
    value: 6573,
    lumpGain: -0.8,
  },
  {
    id: 'ene-2023',
    label: 'Jan 2023',
    when: 'January 2023',
    purchases: 48,
    invested: 4800,
    value: 4421,
    lumpGain: 185,
  },
  {
    id: 'ene-2024',
    label: 'Jan 2024',
    when: 'January 2024',
    purchases: 36,
    invested: 3600,
    value: 2301,
    lumpGain: 7.1,
  },
  {
    id: 'ene-2025',
    label: 'Jan 2025',
    when: 'January 2025',
    purchases: 24,
    invested: 2400,
    value: 1364,
    lumpGain: -50,
  },
  {
    id: 'oct-2025',
    label: 'Oct 2025',
    when: 'October 2025',
    purchases: 15,
    invested: 1500,
    value: 933,
    lumpGain: -60,
  },
  {
    id: 'ene-2026',
    label: 'Jan 2026',
    when: 'January 2026',
    purchases: 12,
    invested: 1200,
    value: 795,
    lumpGain: -47,
  },
]

export const DCA_FIELDS: Fields<DcaFieldId> = [
  {
    id: 'monthly',
    label: 'Monthly purchase',
    min: 10,
    max: 500,
    step: 10,
    initial: 50,
    format: 'dollars',
  },
]

export const DCA_SERIES: ChartSeries[] = [
  { key: 'gain', label: 'Result', color: 'btc' },
]

export const IMPACT_FIELDS: Fields<ImpactFieldId> = [
  {
    id: 'weight',
    label: 'Share of the portfolio in bitcoin',
    min: 0,
    max: 0.5,
    step: 0.01,
    initial: 0.05,
    format: 'percent',
  },
  {
    id: 'fall',
    label: 'Fall in bitcoin',
    min: 0.1,
    max: 0.9,
    step: 0.05,
    initial: 0.75,
    format: 'percent',
  },
  {
    id: 'portfolio',
    label: 'Total portfolio',
    min: 1000,
    max: 100_000,
    step: 1000,
    initial: 10_000,
    format: 'dollars',
  },
]

export const BITWISE_COLUMNS: CompareColumn[] = [
  { id: 'annual', label: 'Annual return' },
  { id: 'volatility', label: 'Volatility' },
  { id: 'drawdown', label: 'Maximum drawdown' },
]

export const BITWISE_ROWS: CompareRow[] = [
  {
    id: 'base',
    label: '60% stocks, 40% bonds',
    cells: { annual: '7.10%', volatility: '8.48%', drawdown: '22.07%' },
  },
  {
    id: 'one',
    label: 'With 1% in bitcoin',
    cells: { annual: '7.94%', volatility: '8.57%', drawdown: '22.73%' },
  },
  {
    id: 'two',
    label: 'With 2.5% in bitcoin',
    cells: { annual: '9.18%', volatility: '8.86%', drawdown: '23.72%' },
  },
  {
    id: 'five',
    label: 'With 5% in bitcoin',
    cells: { annual: '11.21%', volatility: '9.68%', drawdown: '25.35%' },
  },
]

/* ── Other assets ──────────────────────────────────────────────────────── */

export const ASSET_COLUMNS: CompareColumn[] = [
  { id: 'btc', label: 'Bitcoin' },
  { id: 'eth', label: 'Ether' },
  { id: 'stable', label: 'Stablecoins' },
  { id: 'tokens', label: 'Memecoins and new tokens' },
]

export const ASSET_ROWS: CompareRow[] = [
  {
    id: 'what',
    label: 'What it is',
    cells: {
      btc: 'The currency of the Bitcoin network.',
      eth: 'The currency of Ethereum, a network that runs programs.',
      stable: 'Tokens that aim to be worth one dollar each.',
      tokens: 'Tokens anyone can create in minutes on top of another network.',
    },
  },
  {
    id: 'issuer',
    label: 'Who issues it',
    cells: {
      btc: 'Nobody. New blocks create coins according to the rule.',
      eth: 'The network, as payment to those who validate blocks.',
      stable: 'A company, against dollars it receives.',
      tokens: 'Its creator, who usually keeps a good share.',
    },
  },
  {
    id: 'supply',
    label: 'Supply rule',
    cells: {
      btc: 'A maximum of 21 million.',
      eth: 'No cap. Issuance depends on how much ether is locked up for validation.',
      stable: 'It grows and shrinks with deposits and withdrawals.',
      tokens: 'Whatever the creator programmed.',
    },
  },
  {
    id: 'use',
    label: 'What it is used for',
    cells: {
      btc: 'Storing value and transferring it without an intermediary.',
      eth: 'Paying network fees and serving as collateral in its applications.',
      stable:
        'Moving dollars between platforms and between countries, and waiting outside the market.',
      tokens: 'Speculating on the price.',
    },
  },
  {
    id: 'risk',
    label: 'Main risk',
    cells: {
      btc: 'Falls of more than 70%.',
      eth: 'Those of bitcoin, plus bugs in the programs and changes to the network.',
      stable: 'That the reserves fall short or get trapped in a bank.',
      tokens: 'Ending up worth zero. It is the most common outcome.',
    },
  },
]

export const FAILED_SERIES: ChartSeries[] = [
  { key: 'failed', label: 'Tokens that stopped trading', color: 'bear' },
]

/* ── Failures ──────────────────────────────────────────────────────────── */

export const FAILURE_DETAILS: Record<string, Detail> = {
  mtgox: {
    stats: [
      { id: 'year', label: 'Year', value: '2014' },
      { id: 'type', label: 'Type', value: 'Theft from a platform' },
      { id: 'loss', label: 'Missing', value: '650,000 BTC', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'It was the platform where more than 70% of bitcoins were traded in 2013. It halted withdrawals on February 7, 2014 and filed for bankruptcy three weeks later. The coins had been leaving its wallet for years without anyone noticing.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'The trustee recovered part of them, and the payments to creditors are still open: the current deadline runs to October 31, 2027.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'A balance on a platform is a debt that company owes you. If the company fails, you become a creditor.',
      },
    ],
    reading: 'More than a decade later, some customers are still waiting.',
  },
  bitconnect: {
    stats: [
      { id: 'year', label: 'Year', value: '2018' },
      { id: 'type', label: 'Type', value: 'Ponzi scheme' },
      {
        id: 'loss',
        label: 'Alleged fraud',
        value: '$2.4 billion',
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'It offered a “lending programme” with daily interest paid out of the money of those who kept joining. It closed in January 2018 and its token lost 92% of its value.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'The US securities regulator sued it for fraud in 2021. One promoter pleaded guilty and the founder was charged in 2022.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'A high, fixed return paid every day comes out of other customers’ deposits for as long as they keep arriving.',
      },
    ],
    reading:
      'The mechanism is that of any pyramid scheme, with a token instead of banknotes.',
  },
  quadriga: {
    stats: [
      { id: 'year', label: 'Year', value: '2019' },
      { id: 'type', label: 'Type', value: 'Founder fraud' },
      { id: 'loss', label: 'Owed', value: 'CAD 250 million', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'Canada’s largest platform reported in December 2018 that its founder had died and that only he knew the passwords. About 115,000 customers were left without access.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'The Ontario regulator concluded that the founder had run a fraud with customers’ money. The first payment to creditors, in 2023, was 13 cents on the dollar.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'When a single person controls a company’s keys, the customers depend on that person’s honesty and health.',
      },
    ],
    reading:
      'A platform without internal controls fails even if nobody attacks it.',
  },
  terra: {
    stats: [
      { id: 'year', label: 'Year', value: '2022' },
      { id: 'type', label: 'Type', value: 'Stablecoin without reserves' },
      {
        id: 'loss',
        label: 'Value wiped out',
        value: '$45 billion',
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'TerraUSD was meant to be worth one dollar through a mechanism involving another token, LUNA, and it attracted deposits with a yield of 19.45% a year. It began to lose its peg on May 9, 2022, and within a week both tokens were worth almost nothing.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'Its creator pleaded guilty in August 2025 and was sentenced to 15 years in prison on December 11, 2025.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'Calling something “stable” says nothing about what backs it. Ask where the dollars are and who verifies that.',
      },
    ],
    reading:
      'The collapse dragged down funds and lenders that held those tokens as collateral.',
  },
  celsius: {
    stats: [
      { id: 'year', label: 'Year', value: '2022' },
      { id: 'type', label: 'Type', value: 'Insolvent lender' },
      { id: 'loss', label: 'Owed', value: '$4.7 billion', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'It paid up to 17% a year on crypto deposits and lent those funds out. It froze withdrawals for 1.7 million customers on June 13, 2022 and filed for bankruptcy a month later.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'The court ruled that about 600,000 depositors were unsecured creditors. The founder was sentenced to 12 years on May 8, 2025.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'An account that pays interest in crypto is a loan from you to the company, with no deposit insurance.',
      },
    ],
    reading:
      'The 17% a year was payment for a risk the customers could not see.',
  },
  ftx: {
    stats: [
      { id: 'year', label: 'Year', value: '2022' },
      { id: 'type', label: 'Type', value: 'Use of customer funds' },
      { id: 'loss', label: 'Missing', value: '$8 billion', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'The platform lent its customers’ deposits to a sister firm. When that came out, customers withdrew about $6 billion in three days, and the company filed for bankruptcy on November 11, 2022.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'Its founder was convicted of fraud and sentenced to 25 years. An appeals court upheld the conviction on June 12, 2026.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'Size, advertising and sponsorships say nothing about how the funds are kept.',
      },
    ],
    reading:
      'It had more than a million users. It went from operating normally to bankruptcy in nine days.',
  },
  binance: {
    stats: [
      { id: 'year', label: 'Year', value: '2026' },
      { id: 'type', label: 'Type', value: 'Theft from a platform' },
      { id: 'loss', label: 'Stolen', value: '$6.3 billion', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'What happened',
        text: 'On October 29, 2026 an attacker emptied the platform’s wallets on several networks. It is the largest theft of crypto-assets on record.',
      },
      {
        id: 'end',
        label: 'How it ended',
        text: 'The company suspended withdrawals, said it had covered the shortfall with its own funds and announced that it would reopen them in stages from November 1.',
      },
      {
        id: 'lesson',
        label: 'What it teaches',
        text: 'This time the customers did not lose because the company was able to pay. That ability is neither a guarantee nor insurance.',
      },
    ],
    reading:
      'This platform has a person-to-person market in colones. The case shows why it matters how much you leave in a third party’s custody.',
  },
}

/* ── Scam drill ────────────────────────────────────────────────────────── */

export const SCAM_ROUNDS: VerdictRound[] = [
  {
    id: 's1',
    prompt:
      '“Earn 2% a day, guaranteed. Your capital is protected and you can withdraw whenever you want.”',
    lines: [],
    truth: true,
    explanation:
      'Nobody can guarantee a return, and 2% a day is equivalent to multiplying your money by more than a thousand in a year. It is the typical promise of a scheme that pays with the deposits of those who keep joining.',
  },
  {
    id: 's2',
    prompt:
      'Someone you met online weeks ago shows you a platform where they have “already made a lot”. You deposit, see gains on screen and, when you try to withdraw, you are asked to pay a “tax” first.',
    lines: [],
    truth: true,
    explanation:
      'It is the investment fraud most reported to the FBI: a long relationship, a fake platform with made-up gains and charges to “release” the withdrawal. What you see on screen never existed.',
  },
  {
    id: 's3',
    prompt:
      'When you sign up in a platform’s official app, you are asked for a photo of your cédula (Costa Rica’s national ID card) and a selfie.',
    lines: [],
    truth: false,
    explanation:
      'Identifying customers is an obligation for platforms, in Costa Rica too since Ley 10961. What is worth checking is that the app or the domain is the official one.',
  },
  {
    id: 's4',
    prompt:
      '“Support” writes to you on Telegram: to verify your wallet, you need to enter your 12 words at this link.',
    lines: [],
    truth: true,
    explanation:
      'Whoever has the seed phrase has the coins. No legitimate support team asks for it, and wallets do not get “verified” either.',
  },
  {
    id: 's5',
    prompt:
      'A firm offers to recover what you lost in an earlier scam, in exchange for an upfront payment.',
    lines: [],
    truth: true,
    explanation:
      'It is a second scam aimed at people who already fell for one. The FBI received more than 10,000 complaints of this kind in 2025.',
  },
  {
    id: 's6',
    prompt:
      'Before sending, your hardware wallet shows you the address and the amount and asks you to confirm them on the device.',
    lines: [],
    truth: false,
    explanation:
      'That is how it should work. That screen is the last check before a transfer that cannot be reversed. Read all of it.',
  },
  {
    id: 's7',
    prompt:
      'A token created yesterday is up 900% and several famous accounts are promoting it. A handful of addresses hold 70% of the tokens.',
    lines: [],
    truth: true,
    explanation:
      'When a few hold almost everything, they can sell during the rise and leave everyone else with worthless tokens. More than half of the registered tokens no longer trade.',
  },
  {
    id: 's8',
    prompt:
      'An “adviser” offers to trade your account and asks you to install a remote access program to “help you with the setup”.',
    lines: [],
    truth: true,
    explanation:
      'With remote access, that person sees your passwords and can move your funds. Nobody who legitimately manages other people’s money needs to control your computer.',
  },
]

/* ── Costa Rica ────────────────────────────────────────────────────────── */

export const HOLD_COLUMNS: CompareColumn[] = [
  { id: 'exchange', label: 'Foreign platform' },
  { id: 'self', label: 'Self-custody' },
  { id: 'etf', label: 'Spot ETF at a broker' },
]

export const HOLD_ROWS: CompareRow[] = [
  {
    id: 'access',
    label: 'Access',
    cells: {
      exchange:
        'Online sign-up with a cédula or passport. At least one large platform has a person-to-person market in colones.',
      self: 'You buy on a platform and withdraw to your own wallet.',
      etf: 'Requires an account at a foreign broker that accepts residents of Costa Rica (lesson 2).',
    },
  },
  {
    id: 'cost',
    label: 'Costs',
    cells: {
      exchange:
        'A trading fee of 0.1% to 0.8% depending on the platform, plus the price gap when coming in from colones.',
      self: 'Those of the purchase, plus the withdrawal fee and the device if you use a hardware wallet.',
      etf: 'The fund’s annual fee (0.25% for the largest), the broker’s fees and the international transfer.',
    },
  },
  {
    id: 'rules',
    label: 'Regulation',
    cells: {
      exchange:
        'If it provides services in Costa Rica, it must register with SUGEF for anti-money-laundering purposes. That is not a licence, nor supervision of its solvency.',
      self: 'No entity is involved. There is also no one to complain to.',
      etf: 'Fund and broker regulated in their own country. No Costa Rican authority supervises them.',
    },
  },
  {
    id: 'failure',
    label: 'If something fails',
    cells: {
      exchange:
        'You are a creditor of the company. There is no deposit guarantee.',
      self: 'Everything depends on your seed phrase.',
      etf: 'It depends on the rules of the broker’s and the fund’s countries (lesson 2). Nobody covers a fall in the price.',
    },
  },
  {
    id: 'money',
    label: 'Currency',
    cells: {
      exchange:
        'Dollars or stablecoins. Getting in and out from colones has a cost.',
      self: 'The same exposure, without an intermediary.',
      etf: 'Dollars.',
    },
  },
]

export const COST_FIELDS: Fields<CostFieldId> = [
  {
    id: 'amount',
    label: 'Amount in colones',
    min: 20_000,
    max: 2_000_000,
    step: 10_000,
    initial: 100_000,
    format: 'colones',
  },
  {
    id: 'spread',
    label: 'Price above the exchange rate',
    min: 0,
    max: 0.06,
    step: 0.005,
    initial: 0.025,
    format: 'percent',
  },
  {
    id: 'fee',
    label: 'Trading fee',
    min: 0,
    max: 0.02,
    step: 0.001,
    initial: 0.001,
    format: 'percent',
  },
  {
    id: 'withdrawal',
    label: 'Withdrawal fee (assumption)',
    min: 0,
    max: 10,
    step: 0.5,
    initial: 1,
    format: 'dollars-cents',
  },
]

/* ── Review ────────────────────────────────────────────────────────────── */

export const KEY_POINTS: string[] = [
  'Bitcoin is a shared ledger with a fixed issuance rule: there will never be more than 21 million, and 95.8% already exist.',
  'Whoever holds the private key holds the coins. On a platform, the keys belong to the platform and you hold a balance.',
  'The price has fallen more than 65% five times since 2013. The three falls of more than 75% took between 2.3 and 3.2 years to recover.',
  'Buying a little at a time lowers the average price, but it does not prevent losses: the monthly plans started from 2023 onwards are in the red as of December 6, 2026.',
  'In Costa Rica, cryptocurrencies are neither legal tender nor banned. Ley 10961 requires platforms to register with SUGEF to prevent money laundering, and it does not protect the investor.',
  'A guaranteed return, urgency, someone asking for your seed phrase or a payment to release a withdrawal: any one of those signs is enough reason to stop.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'What happens in a halving?',
    options: [
      { id: 'a', text: 'The price of bitcoin is cut in half.' },
      {
        id: 'b',
        text: 'The number of new coins per block is cut in half.',
      },
      { id: 'c', text: 'Half of the existing coins are destroyed.' },
      { id: 'd', text: 'Network fees fall by half.' },
    ],
    answer: 'b',
    explanation:
      'Every 210,000 blocks, issuance per block is divided by two: from 50 to 25, then 12.5, 6.25 and today 3.125. The price is not part of the rule.',
  },
  {
    id: 'q2',
    prompt: 'You have 0.05 BTC on an exchange. What do you actually have?',
    options: [
      { id: 'a', text: 'Coins in your name on the Bitcoin network.' },
      {
        id: 'b',
        text: 'A balance the platform owes you, while it keeps the keys.',
      },
      { id: 'c', text: 'A deposit covered by the deposit guarantee.' },
      { id: 'd', text: 'A private key backed by the platform.' },
    ],
    answer: 'b',
    explanation:
      'When a third party holds custody, you are a creditor of the company. If it goes bankrupt or is robbed, you depend on what it is able to pay. No deposit guarantee covers crypto-assets.',
  },
  {
    id: 'q3',
    prompt:
      'Someone from “support” asks for the 12 words of your wallet to fix a problem. What do you do?',
    options: [
      {
        id: 'a',
        text: 'Give them if the message comes from a verified account.',
      },
      { id: 'b', text: 'Give only the first six.' },
      {
        id: 'c',
        text: 'Do not share them with anyone, through any channel.',
      },
      { id: 'd', text: 'Type them only on the page they point you to.' },
    ],
    answer: 'c',
    explanation:
      'The seed phrase generates all the keys. Whoever has it can move the coins from anywhere, and that transfer cannot be reversed.',
  },
  {
    id: 'q4',
    prompt:
      'A monthly bitcoin purchase plan started in January 2024 showed, as of December 6, 2026:',
    options: [
      {
        id: 'a',
        text: 'A gain, because buying a little at a time removes the risk.',
      },
      { id: 'b', text: 'A loss of about 36%.' },
      { id: 'c', text: 'Exactly what was put in.' },
      {
        id: 'd',
        text: 'A gain equal to investing everything on the first day.',
      },
    ],
    answer: 'b',
    explanation:
      'The average price of those purchases ended up well above the price in December 2026. Spreading out the purchases smooths the entry, but the result still depends on where the price ends up.',
  },
  {
    id: 'q5',
    prompt: 'As of December 6, 2026, Costa Rica’s Ley 10961:',
    options: [
      { id: 'a', text: 'Makes bitcoin legal tender.' },
      { id: 'b', text: 'Bans buying cryptocurrencies.' },
      {
        id: 'c',
        text: 'Requires platforms to register with SUGEF and apply anti-money-laundering controls.',
      },
      {
        id: 'd',
        text: 'Creates insurance for people who lose money on platforms.',
      },
    ],
    answer: 'c',
    explanation:
      'The law amends the anti-money-laundering legislation. Registration is not an authorisation to operate, it does not supervise the platform’s solvency and it does not protect the investor.',
  },
  {
    id: 'q6',
    prompt:
      'With 10% of the portfolio in bitcoin, a 70% fall in its price reduces the total portfolio by:',
    options: [
      { id: 'a', text: '70%.' },
      { id: 'b', text: '10%.' },
      { id: 'c', text: '7%.' },
      { id: 'd', text: '0.7%.' },
    ],
    answer: 'c',
    explanation:
      'The effect is the weight times the fall: 10% × 70% = 7%. The size of the position is the only part of the risk that you decide.',
  },
]

/* ── Sources ───────────────────────────────────────────────────────────── */

export const SOURCES = {
  WHITE_PAPER: {
    id: 'bitcoin-libro-blanco',
    short: 'Nakamoto',
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    publisher: 'Satoshi Nakamoto',
    url: 'https://bitcoin.org/bitcoin.pdf',
    published: '2008',
    accessed: '2026-12-06',
  },
  CONTROLLED_SUPPLY: {
    id: 'bitcoin-oferta-controlada',
    short: 'Bitcoin Wiki',
    title: 'Controlled supply',
    publisher: 'Bitcoin Wiki',
    url: 'https://en.bitcoin.it/wiki/Controlled_supply',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Issuance rule, block heights and the month of each halving.',
  },
  GENESIS: {
    id: 'bitcoin-bloque-genesis',
    short: 'Bitcoin Wiki',
    title: 'Genesis block',
    publisher: 'Bitcoin Wiki',
    url: 'https://en.bitcoin.it/wiki/Genesis_block',
    published: '2026',
    accessed: '2026-12-06',
  },
  NETWORK_STATS: {
    id: 'blockchain-estadisticas',
    short: 'Blockchain.com',
    title: 'Bitcoin network statistics',
    publisher: 'Blockchain.com',
    url: 'https://api.blockchain.info/stats',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: '979,113 blocks and 20,122,228 BTC issued at 04:39 UTC.',
  },
  DEV_GUIDE_CHAIN: {
    id: 'bitcoin-guia-bloques',
    short: 'Bitcoin.org',
    title: 'Developer Guide: Block Chain',
    publisher: 'Bitcoin.org',
    url: 'https://developer.bitcoin.org/devguide/block_chain.html',
    published: '2026',
    accessed: '2026-12-06',
  },
  DEV_GUIDE_TX: {
    id: 'bitcoin-guia-transacciones',
    short: 'Bitcoin.org',
    title: 'Developer Guide: Transactions',
    publisher: 'Bitcoin.org',
    url: 'https://developer.bitcoin.org/devguide/transactions.html',
    published: '2026',
    accessed: '2026-12-06',
  },
  BIP39: {
    id: 'bip-39',
    short: 'BIP-39',
    title: 'Mnemonic code for generating deterministic keys',
    publisher: 'Bitcoin Improvement Proposals',
    url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki',
    published: '2013',
    accessed: '2026-12-06',
  },
  CBECI: {
    id: 'cambridge-consumo-electrico',
    short: 'Cambridge',
    title: 'Cambridge Bitcoin Electricity Consumption Index',
    publisher: 'Cambridge Centre for Alternative Finance',
    url: 'https://ccaf.io/cbnsi/cbeci',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Central estimate of 144.6 TWh a year, with a range of 78.3 to 227.5.',
  },
  COINBASE_SPOT: {
    id: 'coinbase-precio',
    short: 'Coinbase',
    title: 'BTC-USD spot price',
    publisher: 'Coinbase',
    url: 'https://api.coinbase.com/v2/prices/BTC-USD/spot',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Source of the price the panel shows.',
  },
  HACIENDA_RATE: {
    id: 'hacienda-tipo-de-cambio',
    short: 'Hacienda',
    title: 'Tipo de cambio del dólar',
    publisher: 'Ministerio de Hacienda de Costa Rica',
    url: 'https://api.hacienda.go.cr/indicadores/tc/dolar',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Selling rate of ₡445.26 on December 6, 2026.',
  },
  MEMPOOL_FEES: {
    id: 'mempool-comisiones',
    short: 'mempool.space',
    title: 'Recommended Bitcoin network fees',
    publisher: 'mempool.space',
    url: 'https://mempool.space/api/v1/fees/recommended',
    published: '2026-12-07',
    accessed: '2026-12-07',
  },
  COINBASE_CANDLES: {
    id: 'coinbase-velas-diarias',
    short: 'Coinbase',
    title: 'BTC-USD daily candles',
    publisher: 'Coinbase Exchange',
    url: 'https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Daily closes since July 2015. The returns, drawdowns, volatilities and purchase plans are the course’s own calculations on this series.',
  },
  BLOCKCHAIN_PRICE: {
    id: 'blockchain-precio-historico',
    short: 'Blockchain.com',
    title: 'Bitcoin market price, full series',
    publisher: 'Blockchain.com',
    url: 'https://api.blockchain.info/charts/market-price?timespan=all&sampled=false&format=json',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Daily averages used before July 2015.',
  },
  NASDAQ_HISTORY: {
    id: 'nasdaq-ndx-historico',
    short: 'Nasdaq',
    title: 'Nasdaq-100: historical data',
    publisher: 'Nasdaq',
    url: 'https://api.nasdaq.com/api/quote/NDX/historical?assetclass=index&fromdate=2010-12-31&limit=9999&todate=2026-12-06',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Daily series used to calculate volatility and correlation.',
  },
  NASDAQ100_PRICE: RETURN_SOURCES_EN.NASDAQ100_PRICE,
  BIS_1049: {
    id: 'bis-wp-1049',
    short: 'BIS',
    title:
      'Crypto trading and Bitcoin prices: evidence from a new database of retail adoption',
    publisher: 'Bank for International Settlements, Working Paper 1049',
    url: 'https://www.bis.org/publ/work1049.htm',
    published: '2022-11-14',
    accessed: '2026-12-06',
  },
  BITWISE_2026: {
    id: 'bitwise-portafolio-2026',
    short: 'Bitwise',
    title: "Bitcoin's Role in a Traditional Portfolio",
    publisher: 'Bitwise Asset Management',
    url: 'https://s3.us-east-1.amazonaws.com/static.bitwiseinvestments.com/Research/Bitcoins-Role-in-a-Traditional-Portfolio-022026.pdf',
    published: '2026-02',
    accessed: '2026-12-06',
    note: 'A study by a crypto fund manager. It warns that its portfolios were built in hindsight and do not include fees.',
  },
  ECB_2024: {
    id: 'bce-blog-etf-bitcoin',
    short: 'ECB',
    title: 'ETF approval for bitcoin – the naked emperor’s new clothes',
    publisher: 'European Central Bank Blog',
    url: 'https://www.ecb.europa.eu/press/blog/date/2024/html/ecb.blog20240222~0929f86e23.en.html',
    published: '2024-02-22',
    accessed: '2026-12-06',
    note: 'The authors’ opinion, not the bank’s official position.',
  },
  SEC_2024: {
    id: 'sec-etf-bitcoin-2024',
    short: 'SEC',
    title: 'Statement on the Approval of Spot Bitcoin Exchange-Traded Products',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023',
    published: '2024-01-10',
    accessed: '2026-12-06',
  },
  IBIT: {
    id: 'ishares-ibit',
    short: 'iShares',
    title: 'iShares Bitcoin Trust ETF (IBIT)',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/333011/ishares-bitcoin-trust-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Fee of 0.25% and a NAV return of −40.39% in 2026 through December 3.',
  },
  ETHEREUM_STAKING: {
    id: 'ethereum-staking',
    short: 'ethereum.org',
    title: 'Ethereum staking',
    publisher: 'ethereum.org',
    url: 'https://ethereum.org/en/staking/',
    published: '2026-12-03',
    accessed: '2026-12-06',
  },
  ETHEREUM_MERGE: {
    id: 'ethereum-the-merge',
    short: 'ethereum.org',
    title: 'The Merge',
    publisher: 'ethereum.org',
    url: 'https://ethereum.org/en/roadmap/merge/',
    published: '2022-09-15',
    accessed: '2026-12-06',
  },
  DEFILLAMA_STABLES: {
    id: 'defillama-stablecoins',
    short: 'DefiLlama',
    title: 'Stablecoins: circulating supply',
    publisher: 'DefiLlama',
    url: 'https://stablecoins.llama.fi/stablecoins?includePrices=true',
    published: '2026-12-07',
    accessed: '2026-12-07',
  },
  USDC_WIKI: {
    id: 'usdc-wikipedia',
    short: 'Wikipedia',
    title: 'USD Coin',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/USD_Coin',
    published: '2026',
    accessed: '2026-12-06',
  },
  COINGECKO_FAILED: {
    id: 'coingecko-tokens-fallidos',
    short: 'CoinGecko',
    title: 'How Many Cryptocurrencies Have Failed?',
    publisher: 'CoinGecko Research',
    url: 'https://www.coingecko.com/research/publications/how-many-cryptocurrencies-failed',
    published: '2026-04-17',
    accessed: '2026-12-06',
    note: 'Tokens listed on GeckoTerminal between July 2021 and December 2025.',
  },
  MTGOX: {
    id: 'mtgox-wikipedia',
    short: 'Wikipedia',
    title: 'Mt. Gox',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Mt._Gox',
    published: '2026',
    accessed: '2026-12-06',
  },
  BITCONNECT: {
    id: 'bitconnect-wikipedia',
    short: 'Wikipedia',
    title: 'Bitconnect',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bitconnect',
    published: '2026',
    accessed: '2026-12-06',
  },
  QUADRIGA: {
    id: 'osc-quadrigacx',
    short: 'OSC',
    title: 'QuadrigaCX: A Review by Staff of the Ontario Securities Commission',
    publisher: 'Ontario Securities Commission',
    url: 'https://www.osc.ca/quadrigacxreport/',
    published: '2020',
    accessed: '2026-12-06',
  },
  TERRA: {
    id: 'terra-wikipedia',
    short: 'Wikipedia',
    title: 'Terra (blockchain)',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Terra_(blockchain)',
    published: '2026',
    accessed: '2026-12-06',
  },
  CELSIUS: {
    id: 'celsius-wikipedia',
    short: 'Wikipedia',
    title: 'Celsius Network',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Celsius_Network',
    published: '2026',
    accessed: '2026-12-06',
  },
  FTX: {
    id: 'ftx-wikipedia',
    short: 'Wikipedia',
    title: 'Bankruptcy of FTX',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bankruptcy_of_FTX',
    published: '2026',
    accessed: '2026-12-06',
  },
  FTX_APPEAL: {
    id: 'the-block-ftx-apelacion',
    short: 'The Block',
    title:
      'Appeals court rejects Sam Bankman-Fried’s bid for new trial in FTX fraud case',
    publisher: 'The Block',
    url: 'https://theblock.co/news/markets/2026-06-12-appeals-court-rejects-sam-bankman-frieds-bid-for-new-trial-in-ftx-fraud-case-404637',
    published: '2026-06-12',
    accessed: '2026-12-06',
  },
  BINANCE_HACK: {
    id: 'cointelegraph-binance-2026',
    short: 'Cointelegraph',
    title: 'Recap: how Binance’s record $6.3B hack unfolded',
    publisher: 'Cointelegraph',
    url: 'https://cointelegraph.com/news/recap-binances-record-63b-hack-unfolded',
    published: '2026',
    accessed: '2026-12-06',
  },
  FBI_IC3_2025: {
    id: 'fbi-ic3-2025',
    short: 'FBI',
    title: 'Internet Crime Report 2025',
    publisher: 'FBI Internet Crime Complaint Center',
    url: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf',
    published: '2026-04',
    accessed: '2026-12-06',
  },
  ADDRESS_POISONING: {
    id: 'chainalysis-envenenamiento',
    short: 'Chainalysis',
    title: 'Anatomy of an Address Poisoning Scam',
    publisher: 'Chainalysis',
    url: 'https://www.chainalysis.com/blog/address-poisoning-scam/',
    published: '2024-10-23',
    accessed: '2026-12-06',
  },
  LEY_10961_CONSORTIUM: SHARED_SOURCES_EN.CONSORTIUM_LEY_10961,
  LEY_10961_DELFINO: SHARED_SOURCES_EN.DELFINO_LEY_CRIPTOACTIVOS,
  LEY_10961_LEXLATIN: SHARED_SOURCES_EN.LEXLATIN_LEY_10961,
  DGT_OFICIO: {
    id: 'ey-oficio-dgt-0460-2023',
    short: 'EY',
    title:
      'Flash Alert: criterio de la DGT sobre activos virtuales (oficio MH-DGT-OF-0460-2023)',
    publisher: 'EY Costa Rica',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-flash-alert-cr-08-09-23.pdf',
    published: '2023-09-08',
    accessed: '2026-12-06',
    note: 'Summary of the oficio dated August 23, 2023. The original text was not consulted.',
  },
  EXPEDIENTE_25796: SHARED_SOURCES_EN.DELFINO_EXPEDIENTE_25796,
  BINANCE_P2P: SHARED_SOURCES_EN.BINANCE_P2P_COLONES,
  BINANCE_FEES: SHARED_SOURCES_EN.BINANCE_COMISIONES,
  KRAKEN_FEES: SHARED_SOURCES_EN.KRAKEN_COMISIONES,
  LEDGER_SHOP: {
    id: 'ledger-tienda',
    short: 'Ledger',
    title: 'Ledger Nano S Plus',
    publisher: 'Ledger',
    url: 'https://shop.ledger.com/products/ledger-nano-s-plus',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Price shown in colones: ₡29,200.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  BLOQUE: {
    id: 'bloque',
    term: 'Block',
    definition:
      'A group of transactions added to a network’s ledger. In Bitcoin one is closed every ten minutes on average.',
  },
  HALVING: {
    id: 'halving',
    term: 'Halving',
    definition:
      'The cut by half in the new coins that each Bitcoin block creates. It happens every 210,000 blocks, about every four years.',
  },
  PRUEBA_DE_TRABAJO: {
    id: 'prueba-de-trabajo',
    term: 'Proof of work',
    definition:
      'The mechanism by which miners spend computing power and electricity to win the right to add a block.',
  },
  HASH: {
    id: 'hash',
    term: 'Hash',
    definition:
      'A fixed-length digest that a function calculates from any piece of data. The smallest change in the data produces a completely different hash.',
  },
  LLAVE_PRIVADA: {
    id: 'llave-privada',
    term: 'Private key',
    definition:
      'A secret number that lets you sign transactions. Whoever knows it can spend the coins linked to it.',
  },
  FRASE_SEMILLA: {
    id: 'frase-semilla',
    term: 'Seed phrase',
    definition:
      'A list of 12 to 24 words from which a wallet derives all its keys. It is used to restore the wallet on another device.',
  },
  AUTOCUSTODIA: {
    id: 'autocustodia',
    term: 'Self-custody',
    definition:
      'Keeping the keys to your own crypto-assets yourself, with no company in between.',
  },
  EXCHANGE: {
    id: 'plataforma-de-intercambio',
    term: 'Exchange',
    definition:
      'A company where crypto-assets are bought and sold. It usually holds its customers’ keys.',
  },
  SATOSHI: {
    id: 'satoshi',
    term: 'Satoshi',
    definition: 'One hundred-millionth of a bitcoin: 0.00000001 BTC.',
  },
  STABLECOIN: SHARED_TERMS_EN.STABLECOIN,
  PSAV: SHARED_TERMS_EN.PSAV,
  VOLATILIDAD: SHARED_TERMS_EN.VOLATILIDAD,
} satisfies Record<string, GlossaryTerm>
