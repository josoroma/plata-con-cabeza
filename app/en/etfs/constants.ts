import {
  DOMICILE_EXAMPLE,
  IRISH_FUND_WITHHOLDING,
  SP500_FUND_FEES,
  US_DIVIDEND_WITHHOLDING,
  VANGUARD_SP500_UCITS_FEE,
} from '@/app/(es)/etfs/constants'
import type {
  ArbitrageFieldId,
  Domicile,
  DomicileExampleFund,
  DomicileFieldId,
  DomicileFilter,
  EtfFund,
  ExposureFilter,
  FeeFieldId,
  IncomePolicy,
  PolicyFilter,
  SheetLine,
  SheetQuestion,
} from '@/app/(es)/etfs/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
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

export const SLUG = 'etfs'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'que-es', title: 'A basket you buy like a share' },
  { id: 'precio', title: 'Why the price follows the basket' },
  { id: 'costos', title: 'What you pay without getting a bill' },
  { id: 'reparto', title: 'What the fund does with dividends' },
  { id: 'domicilio', title: 'The fund’s country changes the taxes' },
  { id: 'familias', title: 'One index, several funds' },
  { id: 'ficha', title: 'The fact sheet answers six questions' },
  { id: 'repaso', title: 'Review' },
]

export const SOURCES = {
  WIKIPEDIA_ETF: {
    id: 'wikipedia-etf',
    short: 'Wikipedia, ETF',
    title: 'Exchange-traded fund',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Exchange-traded_fund',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Secondary source on creation, redemption and replication. The SEC pages (Investor.gov) on the subject could not be opened.',
  },
  SUGEVAL_EN_QUE_INVERTIR: SHARED_SOURCES_EN.SUGEVAL_EN_QUE_INVERTIR,
  CHACON_2026: SHARED_SOURCES_EN.CHACON_FONDOS_CR_2026,
  NACION_BCR_FONDO:
    SHARED_SOURCES_EN.NACION_BCR_SAFI_FONDO_INMOBILIARIO_2026_10_28,
  ISHARES_IVV: SHARED_SOURCES_EN.ISHARES_IVV,
  SSGA_SPY: SHARED_SOURCES_EN.SSGA_SPY,
  IBKR_COMISIONES: SHARED_SOURCES_EN.IBKR_COMISIONES_ACCIONES,
  MSCI_ACWI: RETURN_SOURCES_EN.MSCI_ACWI,
  MSCI_EM: SHARED_SOURCES_EN.MSCI_EM_FICHA,
  SPIVA_2025: {
    id: 'investmentnews-spiva-2025',
    short: 'InvestmentNews',
    title: 'Active managers stumble again in 2025 as large caps dominate',
    publisher: 'InvestmentNews',
    url: 'https://investmentnews.com/equities/active-managers-stumble-again-in-2025-as-large-caps-dominate/265541',
    published: '2026-03-04',
    accessed: '2026-12-06',
    note: 'Press article on the SPIVA U.S. Year-End 2025 report by S&P Dow Jones Indices. The original report could not be opened.',
  },
  SPIVA_MID_2026: {
    id: 'idea-farm-spiva-mitad-2026',
    short: 'The Idea Farm',
    title: 'SPIVA U.S. Mid-Year 2026',
    publisher: 'The Idea Farm',
    url: 'https://theideafarm.com/portfolio-management/spiva-u-s-mid-year-2026/',
    published: '2026',
    accessed: '2026-12-06',
    note: 'A third party’s summary of the S&P Dow Jones Indices mid-year report. The original report could not be opened.',
  },
  SSGA_UCITS: SHARED_SOURCES_EN.SSGA_ETF_EEUU_O_UCITS,
  IRS_TRATADOS: SHARED_SOURCES_EN.IRS_TRATADOS_DE_RENTA,
  IRS_NO_RESIDENTES: SHARED_SOURCES_EN.IRS_NO_RESIDENTES,
  IRS_PUB_515: SHARED_SOURCES_EN.IRS_PUBLICACION_515,
  IRS_SUCESIONES: SHARED_SOURCES_EN.IRS_SUCESIONES_NO_RESIDENTES,
  IRS_706_NA: SHARED_SOURCES_EN.IRS_FORMULARIO_706_NA,
  USC_2001: SHARED_SOURCES_EN.USC_26_2001,
  USC_2104: SHARED_SOURCES_EN.USC_26_2104,
  TAXES_FOR_EXPATS: SHARED_SOURCES_EN.TAXES_FOR_EXPATS_IMPUESTO_SUCESORIO,
  LEY_10381: SHARED_SOURCES_EN.LEY_10381,
  KPMG_25796: SHARED_SOURCES_EN.KPMG_EXPEDIENTE_25796,
  NACION_25796: SHARED_SOURCES_EN.NACION_RENTAS_PASIVAS_2026,
  DELFINO_25796: SHARED_SOURCES_EN.DELFINO_EXPEDIENTE_25796,
  IBKR_PAISES: SHARED_SOURCES_EN.IBKR_PAISES,
  IBKR_PRIIPS: SHARED_SOURCES_EN.IBKR_PRIIPS,
  HAPI_TARIFAS: SHARED_SOURCES_EN.HAPI_COMISIONES,
  SCHWAB_INTERNACIONAL: SHARED_SOURCES_EN.SCHWAB_INTERNACIONAL_APERTURA,
  STOCKANALYSIS_VOO: {
    id: 'stockanalysis-voo',
    short: 'stockanalysis VOO',
    title: 'Vanguard S&P 500 ETF (VOO)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/voo/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  STOCKANALYSIS_QQQ: SHARED_SOURCES_EN.STOCKANALYSIS_QQQ,
  STOCKANALYSIS_QQQM: {
    id: 'stockanalysis-qqqm',
    short: 'stockanalysis QQQM',
    title: 'Invesco NASDAQ 100 ETF (QQQM)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/qqqm/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  STOCKANALYSIS_VT: {
    id: 'stockanalysis-vt',
    short: 'stockanalysis VT',
    title: 'Vanguard Total World Stock ETF (VT)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vt/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  STOCKANALYSIS_VEA: {
    id: 'stockanalysis-vea',
    short: 'stockanalysis VEA',
    title: 'Vanguard FTSE Developed Markets ETF (VEA)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vea/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  STOCKANALYSIS_VWO: {
    id: 'stockanalysis-vwo',
    short: 'stockanalysis VWO',
    title: 'Vanguard FTSE Emerging Markets ETF (VWO)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vwo/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  STOCKANALYSIS_BND: {
    id: 'stockanalysis-bnd',
    short: 'stockanalysis BND',
    title: 'Vanguard Total Bond Market ETF (BND)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/bnd/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus.',
  },
  ISHARES_IEFA: {
    id: 'ishares-iefa',
    short: 'iShares IEFA',
    title: 'iShares Core MSCI EAFE ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/244049/ishares-core-msci-eafe-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_IEMG: {
    id: 'ishares-iemg',
    short: 'iShares IEMG',
    title: 'iShares Core MSCI Emerging Markets ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/244050/ishares-core-msci-emerging-markets-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_AGG: SHARED_SOURCES_EN.ISHARES_AGG,
  JUSTETF_CSPX: {
    id: 'justetf-cspx',
    short: 'justETF CSPX',
    title: 'iShares Core S&P 500 UCITS ETF USD (Acc), IE00B5BMR087',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B5BMR087',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VUAA: {
    id: 'justetf-vuaa',
    short: 'justETF VUAA',
    title: 'Vanguard S&P 500 UCITS ETF (USD) Accumulating, IE00BFMXXD54',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BFMXXD54',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VUSA: {
    id: 'justetf-vusa',
    short: 'justETF VUSA',
    title: 'Vanguard S&P 500 UCITS ETF (USD) Distributing, IE00B3XXRP09',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3XXRP09',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_SPYL: {
    id: 'justetf-spyl',
    short: 'justETF SPYL',
    title:
      'State Street SPDR S&P 500 UCITS ETF USD Unhedged (Acc), IE000XZSV718',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE000XZSV718',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_SPXS: {
    id: 'justetf-spxs',
    short: 'justETF SPXS',
    title: 'Invesco S&P 500 UCITS ETF Acc, IE00B3YCGJ38',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3YCGJ38',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus. Synthetic replication with unfunded swaps.',
  },
  JUSTETF_EQQQ: {
    id: 'justetf-eqqq',
    short: 'justETF EQQQ',
    title: 'Invesco EQQQ Nasdaq-100 UCITS ETF, IE0032077012',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE0032077012',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_CNDX: {
    id: 'justetf-cndx',
    short: 'justETF CNDX',
    title: 'iShares Nasdaq 100 UCITS ETF (Acc), IE00B53SZB19',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B53SZB19',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VWRA: {
    id: 'justetf-vwra',
    short: 'justETF VWRA',
    title: 'Vanguard FTSE All-World UCITS ETF (USD) Accumulating, IE00BK5BQT80',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VWRL: {
    id: 'justetf-vwrl',
    short: 'justETF VWRL',
    title: 'Vanguard FTSE All-World UCITS ETF (USD) Distributing, IE00B3RBWM25',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3RBWM25',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_ISAC: {
    id: 'justetf-isac',
    short: 'justETF ISAC',
    title: 'iShares MSCI All Country World UCITS ETF USD (Acc), IE00B6R52259',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_IWDA: {
    id: 'justetf-iwda',
    short: 'justETF IWDA',
    title: 'iShares Core MSCI World UCITS ETF USD (Acc), IE00B4L5Y983',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_EIMI: {
    id: 'justetf-eimi',
    short: 'justETF EIMI',
    title:
      'iShares Core MSCI Emerging Markets IMI UCITS ETF (Acc), IE00BKM4GZ66',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BKM4GZ66',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VFEA: {
    id: 'justetf-vfea',
    short: 'justETF VFEA',
    title:
      'Vanguard FTSE Emerging Markets UCITS ETF (USD) Accumulating, IE00BK5BR733',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BR733',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VFEM: {
    id: 'justetf-vfem',
    short: 'justETF VFEM',
    title:
      'Vanguard FTSE Emerging Markets UCITS ETF (USD) Distributing, IE00B3VVMM84',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3VVMM84',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_AGGU: {
    id: 'justetf-aggu',
    short: 'justETF AGGU',
    title:
      'iShares Core Global Aggregate Bond UCITS ETF USD Hedged (Acc), IE00BZ043R46',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BZ043R46',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
  JUSTETF_VAGU: {
    id: 'justetf-vagu',
    short: 'justETF VAGU',
    title:
      'Vanguard Global Aggregate Bond UCITS ETF USD Hedged Accumulating, IE00BG47KJ78',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BG47KJ78',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Data portal; not the issuer’s prospectus.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  ETF: SHARED_TERMS_EN.ETF,
  FONDO_MUTUO: {
    id: 'fondo-mutuo',
    term: 'Mutual fund',
    definition:
      'An investment fund that is not listed on an exchange. You buy and redeem it with the management company, once a day, at the value calculated at the close.',
  },
  VALOR_LIQUIDATIVO: SHARED_TERMS_EN.VALOR_LIQUIDATIVO,
  PARTICIPANTE_AUTORIZADO: {
    id: 'participante-autorizado',
    term: 'Authorised participant',
    definition:
      'A financial institution with a contract to create and redeem an ETF’s shares in large blocks, in exchange for the basket of securities or for cash.',
  },
  PRIMA_Y_DESCUENTO: {
    id: 'prima-y-descuento',
    term: 'Premium and discount',
    definition:
      'The distance between an ETF’s price on the exchange and its net asset value. There is a premium when the price is above it and a discount when it is below.',
  },
  GASTOS_CORRIENTES: SHARED_TERMS_EN.GASTOS_CORRIENTES,
  DIFERENCIAL: {
    id: 'diferencial-de-precios',
    term: 'Spread',
    definition:
      'The distance between the best price at which someone will buy and the best price at which someone will sell.',
  },
  ORDEN_MERCADO: SHARED_TERMS_EN.ORDEN_A_MERCADO,
  ORDEN_LIMITE: SHARED_TERMS_EN.ORDEN_LIMITE,
  DIFERENCIA_DE_SEGUIMIENTO: {
    id: 'diferencia-de-seguimiento',
    term: 'Tracking difference',
    definition:
      'A fund’s return minus its index’s return over the same period. It sums up the costs that arise inside the fund.',
  },
  ACUMULACION: {
    id: 'clase-de-acumulacion',
    term: 'Accumulating class',
    definition:
      'A fund class that reinvests inside the fund the dividends or interest it receives, instead of paying them out. It usually carries the abbreviation Acc.',
  },
  DISTRIBUCION: {
    id: 'clase-de-distribucion',
    term: 'Distributing class',
    definition:
      'A fund class that pays out in cash the dividends or interest it receives, usually every quarter or every month. It usually carries the abbreviation Dist.',
  },
  DOMICILIO: SHARED_TERMS_EN.DOMICILIO_DEL_FONDO,
  UCITS: SHARED_TERMS_EN.UCITS,
  RETENCION: SHARED_TERMS_EN.RETENCION_SOBRE_DIVIDENDOS,
  REPLICA: {
    id: 'replica-de-un-indice',
    term: 'Replication',
    definition:
      'The way a fund copies its index: by buying all of its securities (full physical), a sample of them (sampling) or by contracting its return from a bank (synthetic).',
  },
  GESTION_ACTIVA: {
    id: 'gestion-activa',
    term: 'Active management',
    definition:
      'A fund style in which a manager chooses what to buy and when, aiming to beat an index. The opposite is an index fund, which just copies it.',
  },
  ISIN: {
    id: 'isin',
    term: 'ISIN',
    definition:
      'A twelve-character code that identifies a security on any exchange. The first two letters are the issuer’s country: IE for Ireland, US for the United States.',
  },
} satisfies Record<string, GlossaryTerm>

/* ── what an ETF is ── */

export const FUND_TYPE_COLUMNS: CompareColumn[] = [
  { id: 'etf', label: 'ETF' },
  { id: 'mutuo', label: 'Foreign mutual fund' },
  { id: 'local', label: 'Local open-end investment fund' },
]

export const FUND_TYPE_ROWS: CompareRow[] = [
  {
    id: 'compra',
    label: 'Where you buy it',
    cells: {
      etf: 'On an exchange, through a broker or a puesto de bolsa (a licensed Costa Rican brokerage firm).',
      mutuo: 'From the management company or a distributor.',
      local: 'From the fund management company (SAFI).',
    },
  },
  {
    id: 'precio',
    label: 'When the price is set',
    cells: {
      etf: 'Throughout the session, with every trade.',
      mutuo: 'Once a day, at the close.',
      local: 'Once a day, at the value of the share.',
    },
  },
  {
    id: 'contenido',
    label: 'What it holds',
    cells: {
      etf: 'An index’s basket, or whatever the manager picks.',
      mutuo: 'Whatever the manager picks, or an index’s basket.',
      local: 'It depends on the objective: money market, income or growth.',
    },
  },
  {
    id: 'costos',
    label: 'Costs',
    cells: {
      etf: 'The fund’s yearly fee, the broker’s commission and the spread between buying and selling.',
      mutuo: 'A yearly fee; some charge to get in or to get out.',
      local: 'A yearly management fee, set out in the prospectus.',
    },
  },
  {
    id: 'salida',
    label: 'How you get out',
    cells: {
      etf: 'By selling on the exchange at the price of the moment.',
      mutuo: 'By asking the management company to redeem it.',
      local: 'By asking the SAFI to redeem it.',
    },
  },
  {
    id: 'supervisor',
    label: 'Who supervises it',
    cells: {
      etf: 'The regulator of the country where it is domiciled.',
      mutuo: 'The regulator of the country where it is domiciled.',
      local: 'SUGEVAL.',
    },
  },
]

/* ── creation and redemption ── */

export const ARBITRAGE_FIELDS: SliderDefinition<ArbitrageFieldId>[] = [
  {
    id: 'gap',
    label: 'Starting premium (+) or discount (−)',
    min: -0.015,
    max: 0.015,
    step: 0.001,
    initial: 0.008,
    format: 'signed-percent',
  },
  {
    id: 'cost',
    label: 'Cost of arbitrage (assumption)',
    min: 0.0005,
    max: 0.005,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

/* ── costs ── */

export const FEE_FIELDS: SliderDefinition<FeeFieldId>[] = [
  {
    id: 'initial',
    label: 'Initial amount',
    min: 0,
    max: 50_000,
    step: 1_000,
    initial: 5_000,
    format: 'dollars',
  },
  {
    id: 'monthly',
    label: 'Monthly contribution',
    min: 0,
    max: 1_000,
    step: 25,
    initial: 200,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Time frame',
    min: 5,
    max: 40,
    step: 1,
    initial: 30,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Gross annual return (assumption)',
    min: 0.02,
    max: 0.1,
    step: 0.005,
    initial: 0.07,
    format: 'percent',
  },
  {
    id: 'feeA',
    label: 'Fund A yearly fee',
    min: 0,
    max: 0.025,
    step: 0.0001,
    initial: 0.0007,
    format: 'percent-fine',
  },
  {
    id: 'feeB',
    label: 'Fund B yearly fee',
    min: 0,
    max: 0.025,
    step: 0.0001,
    initial: 0.01,
    format: 'percent-fine',
  },
]

export const FEE_SERIES: ChartSeries[] = [
  { key: 'fondoA', label: 'Fund A', color: 'signal' },
  { key: 'fondoB', label: 'Fund B', color: 'alt' },
  { key: 'aportado', label: 'Total contributed', color: 'muted', dashed: true },
]

/* ── accumulating and distributing ── */

export const INCOME_COLUMNS: CompareColumn[] = [
  { id: 'acumula', label: 'Accumulating (Acc)' },
  { id: 'reparte', label: 'Distributing (Dist)' },
]

export const INCOME_ROWS: CompareRow[] = [
  {
    id: 'dividendos',
    label: 'Dividends',
    cells: {
      acumula: 'The fund reinvests them inside.',
      reparte: 'They reach your account in cash.',
    },
  },
  {
    id: 'reinversion',
    label: 'Reinvesting',
    cells: {
      acumula: 'It happens on its own, with no brokerage commissions.',
      reparte: 'It is up to you: each purchase pays commission and spread.',
    },
  },
  {
    id: 'ingreso',
    label: 'Regular income',
    cells: {
      acumula: 'None. To take money out, you sell shares.',
      reparte: 'Yes, without selling anything.',
    },
  },
  {
    id: 'retencion',
    label: 'Withholding inside the fund',
    cells: {
      acumula: 'The same as in the other class.',
      reparte: 'The same as in the other class.',
    },
  },
  {
    id: 'oferta',
    label: 'Where it exists',
    cells: {
      acumula: 'In UCITS funds. US ETFs generally do not offer it.',
      reparte: 'In UCITS funds and in US ETFs.',
    },
  },
]

/* ── domicile ── */

export const DOMICILE_FIELDS: SliderDefinition<DomicileFieldId>[] = [
  {
    id: 'dividendYield',
    label: 'Fund’s yearly dividend (assumption)',
    min: 0,
    max: 0.05,
    step: 0.0001,
    initial: DOMICILE_EXAMPLE.dividendYield,
    format: 'percent-fine',
  },
  {
    id: 'balance',
    label: 'Balance in the fund',
    min: 5_000,
    max: 500_000,
    step: 5_000,
    initial: DOMICILE_EXAMPLE.balance,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Years holding the fund',
    min: 1,
    max: 30,
    step: 1,
    initial: 20,
    format: 'years',
  },
]

export const DOMICILE_SERIES: ChartSeries[] = [
  { key: 'eeuu', label: 'US-domiciled fund', color: 'alt' },
  { key: 'irlanda', label: 'Ireland-domiciled fund', color: 'signal' },
]

/** Fees: VOO from an aggregator; CSPX and SPYL from justETF, 6 December 2026. */
export const DOMICILE_EXAMPLE_FUNDS: DomicileExampleFund[] = [
  {
    id: 'voo',
    label: 'US (VOO)',
    withholding: US_DIVIDEND_WITHHOLDING,
    fee: 0.0003,
  },
  {
    id: 'cspx',
    label: 'Ireland (CSPX)',
    withholding: IRISH_FUND_WITHHOLDING,
    fee: 0.0007,
  },
  {
    id: 'spyl',
    label: 'Ireland (SPYL)',
    withholding: IRISH_FUND_WITHHOLDING,
    fee: 0.0003,
  },
]

export const DOMICILE_COLUMNS: CompareColumn[] = [
  { id: 'eeuu', label: 'Domiciled in the United States' },
  { id: 'irlanda', label: 'Domiciled in Ireland (UCITS)' },
]

export const DOMICILE_ROWS: CompareRow[] = [
  {
    id: 'dividendos',
    label: 'Dividends from US stocks',
    cells: {
      eeuu: 'The fund receives them in full. You lose 30% when the fund pays you.',
      irlanda:
        'The fund loses 15% when it receives them. What it pays out reaches you with no Irish withholding.',
    },
  },
  {
    id: 'sucesion',
    label: 'US estate tax',
    cells: {
      eeuu: 'It counts as a US asset. If those assets exceed $60,000, the estate must file.',
      irlanda: 'It generally does not count as a US asset.',
    },
  },
  {
    id: 'acumulacion',
    label: 'Accumulating classes',
    cells: {
      eeuu: 'Generally none.',
      irlanda: 'Yes, alongside distributing ones.',
    },
  },
  {
    id: 'comision',
    label: 'Fee, S&P 500 funds',
    cells: {
      eeuu: '0.03% to 0.0945% a year.',
      irlanda: '0.03% to 0.07% a year.',
    },
  },
  {
    id: 'liquidez',
    label: 'On-screen liquidity',
    cells: {
      eeuu: 'Deeper, with narrower spreads.',
      irlanda:
        'It can look thinner and with wider spreads, because trading is spread across several European exchanges.',
    },
  },
  {
    id: 'acceso',
    label: 'Where you buy it',
    cells: {
      eeuu: 'At a broker with access to US exchanges.',
      irlanda: 'At a broker with access to European exchanges.',
    },
  },
  {
    id: 'moneda',
    label: 'Trading currency',
    cells: {
      eeuu: 'Dollars.',
      irlanda:
        'Dollars, euros or pounds, depending on the exchange. Paying in another currency adds an exchange cost.',
    },
  },
]

/* ── fund finder ── */

export const EXPOSURE_OPTIONS: ChoiceOption<ExposureFilter>[] = [
  { value: 'todas', label: 'All' },
  { value: 'sp500', label: 'S&P 500' },
  { value: 'nasdaq100', label: 'Nasdaq-100' },
  { value: 'mundo', label: 'World' },
  { value: 'desarrollados', label: 'Developed' },
  { value: 'emergentes', label: 'Emerging' },
  { value: 'bonos', label: 'Bonds' },
]

export const DOMICILE_OPTIONS: ChoiceOption<DomicileFilter>[] = [
  { value: 'todos', label: 'All' },
  { value: 'eeuu', label: 'United States' },
  { value: 'irlanda', label: 'Ireland' },
]

export const POLICY_OPTIONS: ChoiceOption<PolicyFilter>[] = [
  { value: 'todas', label: 'All' },
  { value: 'acumula', label: 'Accumulates' },
  { value: 'reparte', label: 'Distributes' },
]

/** Cell text for each domicile; the ids stay as in the Spanish edition. */
export const DOMICILE_LABELS: Record<Domicile, string> = {
  eeuu: 'US',
  irlanda: 'Ireland',
}

/** Cell text for each income policy; the ids stay as in the Spanish edition. */
export const POLICY_LABELS: Record<IncomePolicy, string> = {
  acumula: 'Accumulates',
  reparte: 'Distributes',
}

/**
 * Reference funds by exposure, with English text. Fees, launch dates and
 * income policy as read on the page each row cites: issuer pages on 3 and 4
 * December 2026, Stock Analysis in early December 2026 and justETF on
 * 6 December 2026.
 */
export const ETF_FUNDS: EtfFund[] = [
  {
    id: 'voo',
    tickers: 'VOO',
    name: 'Vanguard S&P 500 ETF',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'eeuu',
    fee: 0.0003,
    inception: '2010-09-07',
    policy: 'reparte',
    payout: 'quarterly',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_VOO,
  },
  {
    id: 'ivv',
    tickers: 'IVV',
    name: 'iShares Core S&P 500 ETF',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'eeuu',
    fee: SP500_FUND_FEES.ivv,
    inception: '2000-05-15',
    policy: 'reparte',
    payout: 'quarterly',
    source: SOURCES.ISHARES_IVV,
  },
  {
    id: 'spy',
    tickers: 'SPY',
    name: 'State Street SPDR S&P 500 ETF Trust',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'eeuu',
    fee: SP500_FUND_FEES.spy,
    feeDigits: 4,
    inception: '1993-01-22',
    policy: 'reparte',
    payout: 'quarterly',
    source: SOURCES.SSGA_SPY,
  },
  {
    id: 'cspx',
    tickers: 'CSPX, SXR8',
    name: 'iShares Core S&P 500 UCITS ETF USD (Acc)',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'irlanda',
    fee: 0.0007,
    inception: '2010-05-19',
    policy: 'acumula',
    detail: 'ISIN IE00B5BMR087. Full physical replication.',
    source: SOURCES.JUSTETF_CSPX,
  },
  {
    id: 'vuaa',
    tickers: 'VUAA, VUAG',
    name: 'Vanguard S&P 500 UCITS ETF (USD) Accumulating',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'irlanda',
    fee: VANGUARD_SP500_UCITS_FEE,
    inception: '2019-05-14',
    policy: 'acumula',
    detail: 'ISIN IE00BFMXXD54. Full physical replication.',
    source: SOURCES.JUSTETF_VUAA,
  },
  {
    id: 'vusa',
    tickers: 'VUSA, VUSD',
    name: 'Vanguard S&P 500 UCITS ETF (USD) Distributing',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'irlanda',
    fee: VANGUARD_SP500_UCITS_FEE,
    inception: '2012-05-22',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'ISIN IE00B3XXRP09. Full physical replication.',
    source: SOURCES.JUSTETF_VUSA,
  },
  {
    id: 'spyl',
    tickers: 'SPYL',
    name: 'State Street SPDR S&P 500 UCITS ETF USD Unhedged (Acc)',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'irlanda',
    fee: 0.0003,
    inception: '2023-10-31',
    policy: 'acumula',
    detail: 'ISIN IE000XZSV718. Full physical replication.',
    source: SOURCES.JUSTETF_SPYL,
  },
  {
    id: 'spxs',
    tickers: 'SPXS',
    name: 'Invesco S&P 500 UCITS ETF Acc',
    index: 'S&P 500',
    exposure: 'sp500',
    domicile: 'irlanda',
    fee: 0.0005,
    inception: '2010-05-20',
    policy: 'acumula',
    detail: 'ISIN IE00B3YCGJ38. Synthetic replication with swaps.',
    source: SOURCES.JUSTETF_SPXS,
  },
  {
    id: 'qqq',
    tickers: 'QQQ',
    name: 'Invesco QQQ Trust, Series 1',
    index: 'Nasdaq-100',
    exposure: 'nasdaq100',
    domicile: 'eeuu',
    fee: 0.0018,
    inception: '1999-03-10',
    policy: 'reparte',
    payout: 'quarterly',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_QQQ,
  },
  {
    id: 'qqqm',
    tickers: 'QQQM',
    name: 'Invesco NASDAQ 100 ETF',
    index: 'Nasdaq-100',
    exposure: 'nasdaq100',
    domicile: 'eeuu',
    fee: 0.0015,
    inception: '2020-10-13',
    policy: 'reparte',
    payout: 'quarterly',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_QQQM,
  },
  {
    id: 'eqqq',
    tickers: 'EQQQ, EQQU',
    name: 'Invesco EQQQ Nasdaq-100 UCITS ETF',
    index: 'Nasdaq-100',
    exposure: 'nasdaq100',
    domicile: 'irlanda',
    fee: 0.003,
    inception: '2002-12-02',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'ISIN IE0032077012. Full physical replication.',
    source: SOURCES.JUSTETF_EQQQ,
  },
  {
    id: 'cndx',
    tickers: 'CNDX, SXRV',
    name: 'iShares Nasdaq 100 UCITS ETF (Acc)',
    index: 'Nasdaq-100',
    exposure: 'nasdaq100',
    domicile: 'irlanda',
    fee: 0.003,
    inception: '2010-01-26',
    policy: 'acumula',
    detail: 'ISIN IE00B53SZB19. Full physical replication.',
    source: SOURCES.JUSTETF_CNDX,
  },
  {
    id: 'vt',
    tickers: 'VT',
    name: 'Vanguard Total World Stock ETF',
    index: 'FTSE Global All Cap',
    exposure: 'mundo',
    domicile: 'eeuu',
    fee: 0.0006,
    inception: '2008-06-24',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'Includes small companies.',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_VT,
  },
  {
    id: 'vwra',
    tickers: 'VWRA, VWCE, VWRP',
    name: 'Vanguard FTSE All-World UCITS ETF (USD) Accumulating',
    index: 'FTSE All-World',
    exposure: 'mundo',
    domicile: 'irlanda',
    fee: 0.0014,
    inception: '2019-07-23',
    policy: 'acumula',
    detail: 'ISIN IE00BK5BQT80. Physical replication by sampling.',
    source: SOURCES.JUSTETF_VWRA,
  },
  {
    id: 'vwrl',
    tickers: 'VWRL, VWRD',
    name: 'Vanguard FTSE All-World UCITS ETF (USD) Distributing',
    index: 'FTSE All-World',
    exposure: 'mundo',
    domicile: 'irlanda',
    fee: 0.0014,
    inception: '2012-05-22',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'ISIN IE00B3RBWM25. Physical replication by sampling.',
    source: SOURCES.JUSTETF_VWRL,
  },
  {
    id: 'isac',
    tickers: 'ISAC, SSAC, IUSQ',
    name: 'iShares MSCI All Country World UCITS ETF USD (Acc)',
    index: 'MSCI ACWI',
    exposure: 'mundo',
    domicile: 'irlanda',
    fee: 0.002,
    inception: '2011-10-21',
    policy: 'acumula',
    detail: 'ISIN IE00B6R52259. Physical replication by sampling.',
    source: SOURCES.JUSTETF_ISAC,
  },
  {
    id: 'vea',
    tickers: 'VEA',
    name: 'Vanguard FTSE Developed Markets ETF',
    index: 'FTSE Developed All Cap ex US',
    exposure: 'desarrollados',
    domicile: 'eeuu',
    fee: 0.0003,
    inception: '2007-07-20',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'Excludes the United States.',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_VEA,
  },
  {
    id: 'iefa',
    tickers: 'IEFA',
    name: 'iShares Core MSCI EAFE ETF',
    index: 'MSCI EAFE IMI',
    exposure: 'desarrollados',
    domicile: 'eeuu',
    fee: 0.0008,
    inception: '2012-10-18',
    policy: 'reparte',
    payout: 'twice a year',
    detail: 'Excludes the United States and Canada.',
    source: SOURCES.ISHARES_IEFA,
  },
  {
    id: 'iwda',
    tickers: 'IWDA, SWDA, EUNL',
    name: 'iShares Core MSCI World UCITS ETF USD (Acc)',
    index: 'MSCI World',
    exposure: 'desarrollados',
    domicile: 'irlanda',
    fee: 0.002,
    inception: '2009-09-25',
    policy: 'acumula',
    detail:
      'ISIN IE00B4L5Y983. Physical replication by sampling. Includes the United States.',
    source: SOURCES.JUSTETF_IWDA,
  },
  {
    id: 'vwo',
    tickers: 'VWO',
    name: 'Vanguard FTSE Emerging Markets ETF',
    index: 'FTSE Emerging Markets All Cap China A Inclusion',
    exposure: 'emergentes',
    domicile: 'eeuu',
    fee: 0.0006,
    inception: '2005-03-04',
    policy: 'reparte',
    payout: 'quarterly',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_VWO,
  },
  {
    id: 'iemg',
    tickers: 'IEMG',
    name: 'iShares Core MSCI Emerging Markets ETF',
    index: 'MSCI Emerging Markets IMI',
    exposure: 'emergentes',
    domicile: 'eeuu',
    fee: 0.0009,
    inception: '2012-10-18',
    policy: 'reparte',
    payout: 'twice a year',
    source: SOURCES.ISHARES_IEMG,
  },
  {
    id: 'eimi',
    tickers: 'EIMI',
    name: 'iShares Core MSCI Emerging Markets IMI UCITS ETF (Acc)',
    index: 'MSCI Emerging Markets IMI',
    exposure: 'emergentes',
    domicile: 'irlanda',
    fee: 0.0018,
    inception: '2014-05-30',
    policy: 'acumula',
    detail: 'ISIN IE00BKM4GZ66. Full physical replication.',
    source: SOURCES.JUSTETF_EIMI,
  },
  {
    id: 'vfea',
    tickers: 'VFEA, VFEG',
    name: 'Vanguard FTSE Emerging Markets UCITS ETF (USD) Accumulating',
    index: 'FTSE Emerging',
    exposure: 'emergentes',
    domicile: 'irlanda',
    fee: 0.0017,
    inception: '2019-09-24',
    policy: 'acumula',
    detail: 'ISIN IE00BK5BR733. Full physical replication.',
    source: SOURCES.JUSTETF_VFEA,
  },
  {
    id: 'vfem',
    tickers: 'VFEM, VDEM',
    name: 'Vanguard FTSE Emerging Markets UCITS ETF (USD) Distributing',
    index: 'FTSE Emerging',
    exposure: 'emergentes',
    domicile: 'irlanda',
    fee: 0.0017,
    inception: '2012-05-22',
    policy: 'reparte',
    payout: 'quarterly',
    detail: 'ISIN IE00B3VVMM84. Full physical replication.',
    source: SOURCES.JUSTETF_VFEM,
  },
  {
    id: 'bnd',
    tickers: 'BND',
    name: 'Vanguard Total Bond Market ETF',
    index: 'Bloomberg US Aggregate Float Adjusted',
    exposure: 'bonos',
    domicile: 'eeuu',
    fee: 0.0003,
    inception: '2007-04-03',
    policy: 'reparte',
    payout: 'monthly',
    detail: 'Investment-grade dollar bonds.',
    isUnconfirmed: true,
    source: SOURCES.STOCKANALYSIS_BND,
  },
  {
    id: 'agg',
    tickers: 'AGG',
    name: 'iShares Core US Aggregate Bond ETF',
    index: 'Bloomberg US Aggregate',
    exposure: 'bonos',
    domicile: 'eeuu',
    fee: 0.0003,
    inception: '2003-09-22',
    policy: 'reparte',
    payout: 'monthly',
    detail: 'Investment-grade dollar bonds.',
    source: SOURCES.ISHARES_AGG,
  },
  {
    id: 'aggu',
    tickers: 'AGGU',
    name: 'iShares Core Global Aggregate Bond UCITS ETF USD Hedged (Acc)',
    index: 'Bloomberg Global Aggregate, hedged to dollars',
    exposure: 'bonos',
    domicile: 'irlanda',
    fee: 0.001,
    inception: '2017-11-21',
    policy: 'acumula',
    detail: 'ISIN IE00BZ043R46. Physical replication by sampling.',
    source: SOURCES.JUSTETF_AGGU,
  },
  {
    id: 'vagu',
    tickers: 'VAGU',
    name: 'Vanguard Global Aggregate Bond UCITS ETF USD Hedged Accumulating',
    index:
      'Bloomberg Global Aggregate Float Adjusted and Scaled, hedged to dollars',
    exposure: 'bonos',
    domicile: 'irlanda',
    fee: 0.0008,
    inception: '2019-06-18',
    policy: 'acumula',
    detail: 'ISIN IE00BG47KJ78. Physical replication by sampling.',
    source: SOURCES.JUSTETF_VAGU,
  },
]

/* ── fact-sheet drill ── */

/** An invented fund. Nothing here describes a real product. */
export const SHEET_FUND = {
  name: 'Guaria Global Equity UCITS ETF USD (Acc)',
  ticker: 'EJEM',
  disclaimer:
    'An invented fact sheet for practice. The fund, its index and every figure are fictitious.',
}

export const SHEET_LINES: SheetLine[] = [
  { id: 'isin', label: 'ISIN', value: 'IE00EJEMPLO1' },
  { id: 'domicilio', label: 'Fund domicile', value: 'Ireland' },
  {
    id: 'indice',
    label: 'Benchmark index',
    value: 'Guaria Global Equity (net)',
  },
  { id: 'gastos', label: 'Ongoing charges (TER)', value: '0.15% a year' },
  { id: 'ingresos', label: 'Use of income', value: 'Accumulating' },
  {
    id: 'replica',
    label: 'Replication method',
    value: 'Physical, by sampling',
  },
  { id: 'moneda', label: 'Fund base currency', value: 'US dollars (USD)' },
  {
    id: 'cotizacion',
    label: 'Exchanges and trading currencies',
    value: 'London (USD and GBP), Frankfurt (EUR)',
  },
  { id: 'patrimonio', label: 'Fund size', value: '$2,400 million' },
  { id: 'inicio', label: 'Launch date', value: 'March 14, 2019' },
  {
    id: 'rentabilidad',
    label: 'Annualised 5-year return',
    value: 'Fund 8.90%. Index 9.10%.',
  },
  { id: 'prestamo', label: 'Securities lending', value: 'Yes' },
]

export const SHEET_QUESTIONS: SheetQuestion[] = [
  {
    id: 'costo',
    prompt: 'Which line tells you how much the fund charges each year?',
    answers: ['gastos'],
    explanation:
      'Ongoing charges (TER) of 0.15% come to $1.50 a year for every $1,000 invested. No separate bill arrives: the fund takes them out of its assets day by day.',
  },
  {
    id: 'indice',
    prompt: 'Which line tells you which market the fund copies?',
    answers: ['indice'],
    explanation:
      'The benchmark index defines what is inside. The word “net” means the index already deducts the taxes withheld on dividends, so the comparison with the fund is a fair one.',
  },
  {
    id: 'domicilio',
    prompt: 'Which line tells you the country where the fund is set up?',
    answers: ['domicilio', 'isin'],
    explanation:
      'The domicile is Ireland, and the ISIN confirms it because it starts with IE. The exchange where it trades and the base currency do not change the domicile.',
  },
  {
    id: 'dividendos',
    prompt: 'Which line tells you what happens to the dividends?',
    answers: ['ingresos'],
    explanation:
      'Accumulating: the fund reinvests the dividends and you receive no cash. In a distributing class this line would say “Distributing” and how often it pays.',
  },
  {
    id: 'seguimiento',
    prompt:
      'Which line lets you work out how far the fund fell short of its index?',
    answers: ['rentabilidad'],
    explanation:
      'The index returned 9.10% a year and the fund 8.90%: a tracking difference of 0.20 points a year. That is more than the 0.15% TER, so there were costs beyond the fee.',
  },
  {
    id: 'moneda',
    prompt: 'Which line tells you which currencies you can buy it in?',
    answers: ['cotizacion'],
    explanation:
      'You buy it in dollars, pounds or euros, depending on the exchange. That is the currency of the payment. The fund’s value still depends on the stocks it holds, whatever currency it trades in.',
  },
]

/* ── review: key points and quiz ── */

export const KEY_POINTS = [
  'An ETF is a fund that trades on an exchange. Authorised participants create and redeem shares, and that arbitrage keeps the price close to the value of the basket.',
  'The cost of holding an ETF adds up the yearly fee, the spread, the broker’s commission and the taxes withheld inside the fund. The tracking difference against the index sums up what happens inside the fund.',
  'The fee is charged every year on the accumulated balance. With the simulator’s starting assumptions, paying 1% instead of 0.07% for 30 years leaves the final balance about 18% lower.',
  'As of December 6, 2026, someone who lives in Costa Rica and is neither a citizen nor a resident of the United States loses 30% of the dividends from a fund domiciled in that country, and their estate must file there if their US assets exceed $60,000. An Irish fund loses 15% of US dividends inside the fund, offers accumulating classes and tends to show less on-screen liquidity.',
  'The fact sheet has what you need to compare two funds: fee, index, domicile, use of dividends and return against the index. The ticker changes from one exchange to another; the ISIN does not.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'prima',
    prompt:
      'An ETF trades 0.8% above the value of its basket, and arbitrage costs 0.1%. What does an authorised participant do?',
    options: [
      {
        id: 'a',
        text: 'Buys the basket, hands it to the fund in exchange for new shares and sells them on the exchange.',
      },
      {
        id: 'b',
        text: 'Buys shares on the exchange and asks the fund to redeem them.',
      },
      { id: 'c', text: 'Waits for the fund to lower its fee.' },
      { id: 'd', text: 'Nothing, because a premium leaves no profit.' },
    ],
    answer: 'a',
    explanation:
      'With a premium, creating shares and selling them earns the gap minus the cost. That extra supply pushes the price down until the premium no longer covers the cost of arbitrage. With a discount, the trade runs the other way.',
  },
  {
    id: 'seguimiento',
    prompt:
      'A fund charges 0.15% a year, and over five years it returned 0.20 points a year less than its index. What does that tell you?',
    options: [
      { id: 'a', text: 'That the real fee is 0.35% a year.' },
      { id: 'b', text: 'That the index already has the fee taken out.' },
      {
        id: 'c',
        text: 'That there were costs beyond the fee, such as withheld taxes or trading costs inside the fund.',
      },
      { id: 'd', text: 'That the price on the exchange is miscalculated.' },
    ],
    answer: 'c',
    explanation:
      'The tracking difference gathers everything that happens inside the fund. If it is larger than the fee, the rest comes from taxes withheld on dividends, from trading costs or from imperfect replication.',
  },
  {
    id: 'comision-compuesta',
    prompt:
      'Two funds track the same index. One charges 0.07% a year and the other 1%. After 30 years of monthly contributions, the difference in balance…',
    options: [
      { id: 'a', text: 'Is 0.93% of the final balance.' },
      {
        id: 'b',
        text: 'Is more than 10% of the final balance, because the cost is taken every year from a balance that keeps growing.',
      },
      {
        id: 'c',
        text: 'Disappears, because the more expensive fund always returns more.',
      },
      { id: 'd', text: 'Depends only on the initial amount.' },
    ],
    answer: 'b',
    explanation:
      'With $5,000 to start, $200 a month and an assumed gross return of 7% a year, the 1% fund ends about 18% below the 0.07% fund. Other assumptions change the percentage, but the more expensive fund always ends lower.',
  },
  {
    id: 'domicilio',
    prompt:
      'Someone who lives in Costa Rica, with neither US citizenship nor US residency, holds $150,000 in an S&P 500 ETF domiciled in the United States. As of December 6, 2026, what describes their position with that country?',
    options: [
      {
        id: 'a',
        text: 'There is no withholding, because Costa Rica and the United States have a treaty.',
      },
      {
        id: 'b',
        text: 'Their dividends carry 15% withholding and there is no estate tax.',
      },
      { id: 'c', text: 'They only pay tax if they sell at a profit.' },
      {
        id: 'd',
        text: 'Their dividends carry 30% withholding and, if they die, their estate must file because the balance exceeds $60,000.',
      },
    ],
    answer: 'd',
    explanation:
      'With no treaty, the withholding on dividends is 30%. Shares of a US fund are assets situated in the United States, and above $60,000 a non-resident’s estate must file a return. Confirm your own case with a tax professional.',
  },
  {
    id: 'acumulacion',
    prompt:
      'What sets an accumulating class apart from a distributing class of the same fund?',
    options: [
      { id: 'a', text: 'The accumulating class tracks a different index.' },
      {
        id: 'b',
        text: 'The accumulating class reinvests dividends inside the fund instead of paying them out in cash.',
      },
      {
        id: 'c',
        text: 'The accumulating class bears no withholding in any country.',
      },
      { id: 'd', text: 'The distributing class charges a higher fee.' },
    ],
    answer: 'b',
    explanation:
      'Both classes hold the same portfolio. What changes is where the dividend goes: one reinvests it and the other pays it out. Accumulating does not avoid the withholding that happens before the dividend reaches the fund.',
  },
]
