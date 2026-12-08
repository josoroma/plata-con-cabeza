import type {
  Currency,
  IndexDrawdown,
  KellyFieldId,
  LegendEntry,
  LeverageFieldId,
  LossFigure,
  ProtectionId,
  RecoveryFieldId,
  SizerFieldDefinition,
  StreakFieldId,
  StreakView,
} from '@/app/(es)/gestion-de-riesgo/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { CompareColumn, LessonSectionLink } from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'gestion-de-riesgo'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'riesgo', title: 'Risk is set before you enter' },
  { id: 'stop', title: 'The stop goes where the idea stops being true' },
  { id: 'perdidas', title: 'Losing half means doubling what is left' },
  {
    id: 'rachas',
    title: 'Losing streaks come even when the method is good',
  },
  { id: 'apalancamiento', title: 'Leverage brings liquidation closer' },
  { id: 'kelly', title: 'Kelly sets the ceiling on what you can risk' },
  { id: 'disciplina', title: 'The rules are written before the losing streak' },
  { id: 'repaso', title: 'Review' },
]

/* ── position size ── */

export const SIZER_RISK: SliderDefinition<'risk'>[] = [
  {
    id: 'risk',
    label: 'Risk per trade',
    min: 0.0025,
    max: 0.05,
    step: 0.0025,
    initial: 0.01,
    format: 'percent-fine',
  },
]

export const SIZER_FIELDS: SizerFieldDefinition[] = [
  { id: 'account', label: 'Money in the account' },
  { id: 'entry', label: 'Entry price' },
  { id: 'stop', label: 'Stop price' },
  { id: 'commission', label: 'Entry and exit commissions (optional)' },
]

export const CURRENCIES: Currency[] = [
  {
    value: 'dollars',
    label: 'Dollars',
    format: 'dollars-cents',
    symbol: '$',
    steps: { account: 100, entry: 0.25, stop: 0.25, commission: 0.5 },
    defaults: { account: '5000', entry: '50', stop: '47.5', commission: '0' },
  },
  {
    value: 'colones',
    label: 'Colones',
    format: 'colones',
    symbol: '₡',
    steps: { account: 50000, entry: 250, stop: 250, commission: 100 },
    defaults: {
      account: '2500000',
      entry: '25000',
      stop: '23750',
      commission: '0',
    },
  },
]

/* ── stops ── */

export const GAP_CHART_LABEL =
  'Example candles: bought at 50 with the stop at 47. Days later the price opens at 44, below the stop, without trading at the prices in between.'

/* ── loss and recovery ── */

export const RECOVERY_FIELDS: SliderDefinition<RecoveryFieldId>[] = [
  {
    id: 'loss',
    label: 'Loss',
    min: 0.05,
    max: 0.9,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
  {
    id: 'rate',
    label: 'Assumed annual return',
    min: 0.02,
    max: 0.15,
    step: 0.005,
    initial: 0.07,
    format: 'percent',
  },
]

export const RECOVERY_BAR_SERIES: ChartSeries[] = [
  { key: 'gain', label: 'Gain needed', color: 'muted' },
]

export const RECOVERY_PATH_SERIES: ChartSeries[] = [
  { key: 'value', label: 'Account value', color: 'signal', kind: 'area' },
]

export const RECOVERY_BARS_LABEL =
  'Gain needed to get back to the starting point after losing between 10% and 60% of the account, with the chosen loss highlighted.'

export const RECOVERY_PATH_LABEL =
  'Account value year by year, from what is left after the loss until it is back at the starting value, at the assumed return.'

export const RECOVERY_LEGEND: LegendEntry[] = [
  { id: 'elegida', label: 'The chosen loss', color: 'bear' },
  { id: 'otras', label: 'Other losses, for comparison', color: 'muted' },
  { id: 'camino', label: 'Path back to the starting value', color: 'signal' },
]

/**
 * Month-end total-return drawdowns of index ETFs, in US dollars, as read on
 * the pages cited next to the table (data to 30 November 2026).
 */
export const INDEX_DRAWDOWNS: IndexDrawdown[] = [
  {
    id: 'nasdaq-2000',
    label: 'Nasdaq-100 (QQQ)',
    period: 'April 2000 to September 2002',
    loss: 0.8108,
    recovery: 'October 2014, 175 months after the peak',
  },
  {
    id: 'sp500-2007',
    label: 'S&P 500 (SPY)',
    period: 'November 2007 to February 2009',
    loss: 0.508,
    recovery: 'March 2012, 53 months after the peak',
  },
  {
    id: 'sp500-2022',
    label: 'S&P 500 (SPY)',
    period: 'January to September 2022',
    loss: 0.2393,
    recovery: 'December 2023, 24 months after the peak',
  },
  {
    id: 'bonos-2020',
    label: 'US bonds (BND)',
    period: 'August 2020 to October 2022',
    loss: 0.1728,
    recovery: 'Not recovered as of November 30, 2026',
  },
]

export const DRAWDOWN_COLUMNS: CompareColumn[] = [
  { id: 'periodo', label: 'Peak to trough' },
  { id: 'caida', label: 'Drawdown' },
  { id: 'ganancia', label: 'Gain to get back' },
  { id: 'recuperacion', label: 'When it regained the peak' },
]

/* ── losing streaks and risk of ruin ── */

export const STREAK_FIELDS: SliderDefinition<StreakFieldId>[] = [
  {
    id: 'winRate',
    label: 'Win rate',
    min: 0.25,
    max: 0.6,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'payoff',
    label: 'Win/loss ratio',
    min: 0.5,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'multiple',
  },
  {
    id: 'risk',
    label: 'Risk per trade',
    min: 0.0025,
    max: 0.1,
    step: 0.0025,
    initial: 0.02,
    format: 'percent-fine',
  },
  {
    id: 'trades',
    label: 'Number of trades',
    min: 50,
    max: 300,
    step: 10,
    initial: 200,
    format: 'number',
  },
  {
    id: 'streak',
    label: 'Losses in a row you want to measure',
    min: 3,
    max: 15,
    step: 1,
    initial: 8,
    format: 'number',
  },
  {
    id: 'drawdown',
    label: 'Drawdown that would count as ruin',
    min: 0.1,
    max: 0.8,
    step: 0.05,
    initial: 0.3,
    format: 'percent',
  },
]

export const STREAK_VIEWS: ChoiceOption<StreakView>[] = [
  { value: 'abanico', label: 'Fan of paths' },
  { value: 'comparacion', label: '1% vs. 5%' },
]

export const FAN_SERIES: ChartSeries[] = [
  { key: 'path1', label: 'Path 1', color: 'muted' },
  { key: 'path2', label: 'Path 2', color: 'muted' },
  { key: 'path3', label: 'Path 3', color: 'muted' },
  { key: 'path4', label: 'Path 4', color: 'muted' },
  { key: 'path5', label: 'Path 5', color: 'muted' },
  { key: 'p90', label: '90th percentile', color: 'bull', dashed: true },
  { key: 'p10', label: '10th percentile', color: 'bear', dashed: true },
  { key: 'median', label: 'Median', color: 'signal' },
]

export const FAN_LEGEND: LegendEntry[] = [
  { id: 'mediana', label: 'Median of the 300', color: 'signal' },
  {
    id: 'p90',
    label: 'One in ten is above',
    color: 'bull',
    dashed: true,
  },
  {
    id: 'p10',
    label: 'One in ten is below',
    color: 'bear',
    dashed: true,
  },
  { id: 'muestra', label: 'Five individual paths', color: 'muted' },
]

export const FAN_CHART_LABEL =
  'Three hundred simulated accounts that start at 100 and follow the same method: five individual paths, the median and the 10th and 90th percentiles, trade by trade.'

export const DUEL_SERIES: ChartSeries[] = [
  { key: 'low', label: 'At 1% per trade', color: 'signal' },
  { key: 'high', label: 'At 5% per trade', color: 'bear' },
]

export const DUEL_LEGEND: LegendEntry[] = [
  { id: 'low', label: 'At 1% per trade', color: 'signal' },
  { id: 'high', label: 'At 5% per trade', color: 'bear' },
]

export const DUEL_CHART_LABEL =
  'One sequence of wins and losses applied to two accounts that start at 100, one with 1% risk per trade and the other with 5%.'

export const STREAK_TABLE_COLUMNS: CompareColumn[] = [
  { id: 'diez', label: 'Ten losses in a row' },
  { id: 'veinte', label: 'Twenty losses in a row' },
  { id: 'volver', label: 'Gain to get back after the twenty' },
]

/* ── leverage and liquidation ── */

export const LEVERAGE_FIELDS: SliderDefinition<LeverageFieldId>[] = [
  {
    id: 'leverage',
    label: 'Leverage',
    min: 1,
    max: 50,
    step: 1,
    initial: 10,
    format: 'multiple',
  },
  {
    id: 'maintenance',
    label: 'Minimum margin, as a share of the initial margin',
    min: 0.25,
    max: 0.9,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

export const PROTECTION_OPTIONS: ChoiceOption<ProtectionId>[] = [
  { value: 'sin', label: 'No negative balance protection' },
  { value: 'con', label: 'With protection' },
]

export const LEVERAGE_SERIES: ChartSeries[] = [
  { key: 'unlevered', label: 'Without leverage', color: 'muted' },
  { key: 'floor', label: 'Required minimum', color: 'bear', dashed: true },
  { key: 'levered', label: 'With leverage', color: 'signal' },
]

export const LEVERAGE_LEGEND: LegendEntry[] = [
  { id: 'levered', label: 'Leveraged account', color: 'signal' },
  {
    id: 'unlevered',
    label: 'The same purchase without a loan',
    color: 'muted',
  },
  {
    id: 'floor',
    label: 'Minimum the platform requires',
    color: 'bear',
    dashed: true,
  },
]

export const LEVERAGE_CHART_LABEL =
  'Example path, session by session, of a leveraged account, of the same purchase without a loan and of the minimum the platform requires, as a share of the deposit.'

/**
 * Share of retail CFD and forex clients that lost money, as published by each
 * regulator or provider. Each row has its source in SOURCES.
 */
export const CFD_LOSS_FIGURES: LossFigure[] = [
  {
    id: 'esma',
    who: 'European Union',
    what: 'Retail CFD accounts, according to the national regulators',
    period: 'Analyses summarised by ESMA in 2018',
    low: 0.74,
    high: 0.89,
  },
  {
    id: 'amf',
    who: 'France',
    what: '14,799 active CFD and forex clients',
    period: 'From 2009 to 2012, the four years combined',
    low: 0.89,
    isFloor: true,
  },
  {
    id: 'fca',
    who: 'United Kingdom',
    what: 'Representative sample of CFD accounts',
    period: 'Published in December 2016, no period stated',
    low: 0.82,
  },
  {
    id: 'cnmv',
    who: 'Spain',
    what: 'CFD clients',
    period: 'January 2015 to September 2016',
    low: 0.82,
  },
  {
    id: 'avisos',
    who: 'Four providers',
    what: 'Risk warnings from Saxo, CMC Markets, IG and XTB',
    period: 'Read on December 6, 2026',
    low: 0.61,
    high: 0.78,
  },
]

export const CFD_LOSS_COLUMNS: CompareColumn[] = [
  { id: 'que', label: 'What was measured' },
  { id: 'periodo', label: 'Period' },
  { id: 'pierden', label: 'Lost money' },
]

/* ── Kelly ── */

export const KELLY_FIELDS: SliderDefinition<KellyFieldId>[] = [
  {
    id: 'winRate',
    label: 'Win rate',
    min: 0.2,
    max: 0.7,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'payoff',
    label: 'Win/loss ratio',
    min: 0.5,
    max: 4,
    step: 0.1,
    initial: 2,
    format: 'multiple',
  },
]

export const KELLY_SERIES: ChartSeries[] = [
  { key: 'safe', label: 'Up to half Kelly', color: 'bull', kind: 'area' },
  { key: 'over', label: 'Beyond Kelly', color: 'bear', kind: 'area' },
  { key: 'growth', label: 'Growth per trade', color: 'signal' },
]

export const KELLY_LEGEND: LegendEntry[] = [
  {
    id: 'growth',
    label: 'Expected growth per trade',
    color: 'signal',
  },
  { id: 'safe', label: 'From zero to half Kelly', color: 'bull' },
  { id: 'over', label: 'More risk than Kelly', color: 'bear' },
]

export const KELLY_CHART_LABEL =
  'Expected growth per trade by the share of the account at risk: it rises up to Kelly, falls after it and drops below zero near twice Kelly.'

/* ── journal ── */

export const JOURNAL_FIELD_LABEL = 'Size of the result, in R'

export const JOURNAL_SERIES: ChartSeries[] = [
  { key: 'total', label: 'Cumulative R', color: 'signal', kind: 'area' },
]

export const JOURNAL_CHART_LABEL =
  'Cumulative result of the journal in multiples of R, trade by trade.'

/* ── review ── */

export const KEY_POINTS = [
  'The risk of a trade is decided before you enter: a small, fixed share of the account, which becomes a number of units when you divide it by the distance to the stop.',
  'The stop goes at the price that disproves the idea. It caps the planned loss, but a gap or slippage can fill it at a worse price.',
  'Losing 50% means you have to gain 100%. Losing streaks show up even when the method has an edge, and the risk per trade decides how deep they sink the account.',
  'Leverage brings the margin call and forced liquidation closer: the deposit is gone after an adverse move of 1 ÷ leverage.',
  'Kelly is a ceiling calculated from uncertain data. Positions that move together add up their risk, and the limits for stopping are written before the losing streak.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'tamano',
    prompt:
      'A $4,000 account risks 1% per trade. The entry is at $20 and the stop goes at $19. How many units fit?',
    options: [
      { id: 'a', text: '20 units.' },
      { id: 'b', text: '40 units.' },
      { id: 'c', text: '200 units.' },
      { id: 'd', text: '2,000 units.' },
    ],
    answer: 'b',
    explanation:
      '1% of $4,000 is $40. Each unit risks $1, the distance between the entry and the stop, and $40 divided by $1 gives 40 units. The position is worth $800 and what is at risk is $40. With 200 units, the loss at the stop would be $200, 5% of the account.',
  },
  {
    id: 'recuperacion',
    prompt:
      'An account falls 20%. How much does what is left have to gain to get back to the starting point?',
    options: [
      { id: 'a', text: '20%.' },
      { id: 'b', text: '22%.' },
      { id: 'c', text: '25%.' },
      { id: 'd', text: '40%.' },
    ],
    answer: 'c',
    explanation:
      'Out of every 100, 80 are left, and to get back to 100 those 80 have to gain 20, which is 25% of 80. The gain needed is loss ÷ (1 − loss): it grows faster than the loss and reaches 100% when the fall is 50%.',
  },
  {
    id: 'hueco',
    prompt:
      'You bought at $50 with a stop order at $47. The next day the price opens at $44. What happens to the order?',
    options: [
      {
        id: 'a',
        text: 'It fills near $44 and the loss is larger than 1R.',
      },
      { id: 'b', text: 'It fills at $47, the price you set.' },
      { id: 'c', text: 'It is cancelled, because the price went past it.' },
      {
        id: 'd',
        text: 'The broker covers the difference between $47 and $44.',
      },
    ],
    answer: 'a',
    explanation:
      'A stop order is triggered at its level and fills as a market order, at whatever price there is. After a gap, that price is the open: the loss is $6 per unit instead of $3, that is, −2R. Only a guaranteed stop, which charges a premium, holds to the level.',
  },
  {
    id: 'cero',
    prompt:
      'With leverage of 20 to 1, what adverse move leaves the account at zero?',
    options: [
      { id: 'a', text: '20%.' },
      { id: 'b', text: '10%.' },
      { id: 'c', text: '2%.' },
      { id: 'd', text: '5%.' },
    ],
    answer: 'd',
    explanation:
      'The deposit is gone when the price moves 1 ÷ leverage against you: 1 ÷ 20 is 5%. The margin call and the forced liquidation come before that point, unless a gap jumps past them.',
  },
  {
    id: 'kelly',
    prompt:
      'The Kelly calculation for a method gives 10% of the account per trade. What best describes how that figure is used?',
    options: [
      {
        id: 'a',
        text: 'Always risk 10%, because it maximises growth.',
      },
      {
        id: 'b',
        text: 'Take it as a ceiling and risk a fraction of it, because the real edge is known only with error.',
      },
      { id: 'c', text: 'Risk 20%, to grow twice as fast.' },
      {
        id: 'd',
        text: 'Discard it, because it only works for casino games.',
      },
    ],
    answer: 'b',
    explanation:
      'Kelly maximises growth only if the win rate and the win/loss ratio are exact, and in trading they are estimated with error. Risking more than Kelly reduces growth, and near twice Kelly it takes growth to zero. Half Kelly keeps about three quarters of the growth with much smaller drawdowns.',
  },
]

/* ── sources and glossary ── */

export const SOURCES = {
  FINRA_4210: SHARED_SOURCES_EN.FINRA_RULE_4210,
  ESMA_2018: SHARED_SOURCES_EN.ESMA_CFD_2018,
  AMF_2014: {
    id: 'amf-cfd-forex-2014',
    short: 'AMF',
    title: "La lettre de l'Observatoire de l'épargne de l'AMF, n° 10",
    publisher: 'Autorité des marchés financiers (France)',
    url: 'https://www.amf-france.org/sites/institutionnel/files/contenu_simple/lettre_ou_cahier/lettre_observatoire/La%20lettre%20de%20l%27Observatoire%20de%20l%27epargne%20de%20l%27AMF%20-%20ndeg%2010%20-%20Octobre%202014.pdf',
    published: '2014-10',
    accessed: '2026-12-06',
    note: 'Clients of regulated providers between 2009 and 2012, with leverage levels from before the European caps.',
  },
  FCA_2016: {
    id: 'fca-cfd-2016',
    short: 'FCA',
    title: 'FCA proposes stricter rules for contract for difference products',
    publisher: 'Financial Conduct Authority (United Kingdom)',
    url: 'https://www.fca.org.uk/news/press-releases/fca-proposes-stricter-rules-contract-difference-products',
    published: '2016-12-06',
    accessed: '2026-12-06',
    note: 'The press release does not state the period the sample covers.',
  },
  CNMV_2017: SHARED_SOURCES_EN.CNMV_CFD_2017,
  ASIC_2022: {
    id: 'asic-cfd-2022',
    short: 'ASIC',
    title:
      '22-082MR ASIC’s CFD product intervention order extended for five years',
    publisher: 'Australian Securities and Investments Commission',
    url: 'https://asic.gov.au/about-asic/news-centre/find-a-media-release/2022-releases/22-082mr-asic-s-cfd-product-intervention-order-extended-for-five-years/',
    published: '2022-04',
    accessed: '2026-12-06',
    note: 'Compares the six months after the order with the period before it, which includes the most volatile quarters of the start of the pandemic.',
  },
  HEIMER_SIMSEK_2019: {
    id: 'heimer-simsek-2019',
    short: 'Heimer and Simsek',
    title: 'Should Retail Investors’ Leverage Be Limited?',
    publisher: 'Journal of Financial Economics, 132(3), 1–21',
    url: 'https://www.nber.org/papers/w24176',
    published: '2019',
    accessed: '2026-12-06',
    note: 'The link goes to the NBER working paper version. It studies a single rule change and a single database.',
  },
  IG_CHARGES: SHARED_SOURCES_EN.IG_CARGOS_REINO_UNIDO,
  CMC_WARNING: SHARED_SOURCES_EN.CMC_MARKETS_AVISO_REINO_UNIDO,
  SAXO_WARNING: SHARED_SOURCES_EN.SAXO_AVISO_REINO_UNIDO,
  XTB_WARNING: SHARED_SOURCES_EN.XTB_AVISO,
  FINRA_APALANCADOS: {
    id: 'finra-etf-apalancados',
    short: 'FINRA',
    title:
      'Leveraged and Inverse ETFs: Specialized Products with Extra Risks for Buy-and-Hold Investors',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/investors/alerts/leveraged-and-inverse-etfs-specialized-products-extra-risks-buy-and-hold-investors',
    published: '2022-07-28',
    accessed: '2026-12-06',
  },
  SIPC: SHARED_SOURCES_EN.SIPC_QUE_PROTEGE,
  OSLER_2003: SHARED_SOURCES_EN.OSLER_2003,
  KAMINSKI_LO_2014: {
    id: 'kaminski-lo-2014',
    short: 'Kaminski and Lo',
    title: 'When Do Stop-Loss Rules Stop Losses?',
    publisher: 'Journal of Financial Markets, 18, 234–254',
    url: 'https://econpapers.repec.org/RePEc:eee:finmar:v:18:y:2014:i:c:p:234-254',
    published: '2014',
    accessed: '2026-12-06',
    note: 'The empirical part switches from stocks to bonds once a month; it does not study stops on short-term trades.',
  },
  MACLEAN_2010: {
    id: 'maclean-thorp-ziemba-2010',
    short: 'MacLean et al.',
    title: 'Good and bad properties of the Kelly criterion',
    publisher:
      'L. C. MacLean, E. O. Thorp and W. T. Ziemba; copy hosted by the University of California, Berkeley',
    url: 'https://www.stat.berkeley.edu/~aldous/157/Papers/Good_Bad_Kelly.pdf',
    published: '2010',
    accessed: '2026-12-06',
  },
  GEBOERS_DEPAIRE_2023: {
    id: 'geboers-depaire-2023',
    short: 'Geboers and Depaire',
    title:
      'Article on the Kelly criterion and the maximum drawdown of the account, with simulations',
    publisher: 'Entropy, 25(2), 202; read on PubMed Central',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9955835',
    published: '2023',
    accessed: '2026-12-06',
    note: 'The title is a description. The drawdown probabilities come from a continuous-time approximation that the authors attribute to Thorp.',
  },
  BARBER_ODEAN_2000: SHARED_SOURCES_EN.BARBER_ODEAN_2000,
  LAZYPORTFOLIO_QQQ: SHARED_SOURCES_EN.LAZYPORTFOLIO_QQQ,
  LAZYPORTFOLIO_SPY: SHARED_SOURCES_EN.LAZYPORTFOLIO_SPY,
  LAZYPORTFOLIO_BND: SHARED_SOURCES_EN.LAZYPORTFOLIO_BND,
  SUGEVAL_FRAUDES: {
    id: 'sugeval-prevencion-de-fraudes',
    short: 'SUGEVAL',
    title: 'Prevención de fraudes',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/prevencion-de-fraudes.html',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'The page is undated; the date is the day it was consulted.',
  },
  SUGEVAL_FOREX_2018: SHARED_SOURCES_EN.SUGEVAL_ADVERTENCIA_FOREX_2018,
  SUGEVAL_EDUCACION_2021: SHARED_SOURCES_EN.SUGEVAL_PLATAFORMAS_EDUCACION_2021,
  SUGEVAL_ALERTAS: SHARED_SOURCES_EN.SUGEVAL_ALERTAS_AL_INVERSIONISTA,
} satisfies Record<string, Source>

export const TERMS = {
  RIESGO_POR_OPERACION: {
    id: 'riesgo-por-operacion',
    term: 'Risk per trade',
    definition:
      'The share of the account you accept losing on a single trade if the price reaches the stop. It is set before you enter.',
  },
  TAMANO_DE_POSICION: SHARED_TERMS_EN.TAMANO_DE_POSICION,
  ORDEN_STOP: SHARED_TERMS_EN.ORDEN_STOP,
  HUECO: SHARED_TERMS_EN.HUECO_DE_PRECIO,
  DESLIZAMIENTO: SHARED_TERMS_EN.DESLIZAMIENTO,
  MULTIPLO_R: SHARED_TERMS_EN.MULTIPLO_R,
  ESPERANZA: SHARED_TERMS_EN.ESPERANZA_MATEMATICA,
  CAIDA_MAXIMA: SHARED_TERMS_EN.CAIDA_MAXIMA,
  RIESGO_DE_RUINA: {
    id: 'riesgo-de-ruina',
    term: 'Risk of ruin',
    definition:
      'The probability of losing so much that you can no longer keep trading.',
  },
  APALANCAMIENTO: SHARED_TERMS_EN.APALANCAMIENTO,
  MARGEN: {
    id: 'margen',
    term: 'Margin',
    definition:
      'Your own money backing a position opened with a loan. The maintenance margin is the minimum the platform requires you to keep while the position stays open.',
  },
  LLAMADA_DE_MARGEN: {
    id: 'llamada-de-margen',
    term: 'Margin call',
    definition:
      'A notice from the platform when the account’s own money falls below the maintenance margin: you have to deposit more or reduce the position.',
  },
  LIQUIDACION_FORZOSA: SHARED_TERMS_EN.LIQUIDACION_FORZOSA,
  CFD: SHARED_TERMS_EN.CFD,
  KELLY: {
    id: 'criterio-de-kelly',
    term: 'Kelly criterion',
    definition:
      'A formula that gives the share of the account that maximises the long-run growth of a method with an edge. Risking more than that share reduces growth.',
  },
  CORRELACION: SHARED_TERMS_EN.CORRELACION,
  RIESGO_ABIERTO: {
    id: 'riesgo-abierto',
    term: 'Open risk',
    definition:
      'The sum of what the account would lose if the stops of all open positions were filled at once.',
  },
  BITACORA: SHARED_TERMS_EN.BITACORA_DE_OPERACIONES,
} satisfies Record<string, GlossaryTerm>
