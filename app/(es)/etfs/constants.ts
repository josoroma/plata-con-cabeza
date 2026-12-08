import type {
  ArbitrageFieldId,
  Domicile,
  DomicileExampleFund,
  DomicileFieldId,
  DomicileFilter,
  EstateBracket,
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
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'etfs'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'que-es', title: 'Una canasta que se compra como una acción' },
  { id: 'precio', title: 'Por qué el precio sigue a la canasta' },
  { id: 'costos', title: 'Lo que se paga sin recibir factura' },
  { id: 'reparto', title: 'Qué hace el fondo con los dividendos' },
  { id: 'domicilio', title: 'El país del fondo cambia los impuestos' },
  { id: 'familias', title: 'Un mismo índice, varios fondos' },
  { id: 'ficha', title: 'La ficha responde seis preguntas' },
  { id: 'repaso', title: 'Repaso' },
]

/** The day the fees, tax rules and broker access in this lesson were checked. */
export const FACTS_AS_OF = '2026-12-06'

export const SOURCES = {
  WIKIPEDIA_ETF: {
    id: 'wikipedia-etf',
    short: 'Wikipedia, ETF',
    title: 'Exchange-traded fund',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Exchange-traded_fund',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Fuente secundaria sobre creación, reembolso y réplica. Las páginas de la SEC (Investor.gov) sobre el tema no se pudieron abrir.',
  },
  SUGEVAL_EN_QUE_INVERTIR: {
    id: 'sugeval-en-que-invertir',
    short: 'SUGEVAL',
    title: '¿En qué invertir?',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/en-que-invertir.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazo de reembolso de los fondos de mercado de dinero.',
  },
  CHACON_2026: {
    id: 'chacon-fondos-cr-2026',
    short: 'Chacón',
    title: 'Retos de los fondos de inversión en Costa Rica',
    publisher: 'Presentación de Víctor Chacón en FIMVA',
    url: 'https://www.bcv.hn/wp-content/uploads/2026/07/Victor-Chacon-Fondos-CR-final_pdf.pdf',
    published: '2026-06-25',
    accessed: '2026-12-06',
    note: 'Cifras de la industria a marzo de 2026.',
  },
  NACION_BCR_FONDO: {
    id: 'nacion-bcr-safi-fondo-inmobiliario-2026-10-28',
    short: 'La Nación',
    title:
      'Recompra del Parque Empresarial del Pacífico y su efecto en el fondo inmobiliario de BCR SAFI',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/este-es-el-efecto-inmediato-para-los/QE4VWPU4NFFUTNAYY4FV46MKQ4/story/',
    published: '2026-10-28',
    accessed: '2026-12-06',
    note: 'Prensa. Título descrito, no literal. Valor contable y precio de mercado de una participación.',
  },
  ISHARES_IVV: {
    id: 'ishares-ivv',
    short: 'iShares IVV',
    title: 'iShares Core S&P 500 ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Comisión, fecha de inicio y diferencial mediano de 30 días.',
  },
  SSGA_SPY: {
    id: 'ssga-spy',
    short: 'State Street SPY',
    title: 'State Street SPDR S&P 500 ETF Trust (SPY)',
    publisher: 'State Street Investment Management',
    url: 'https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy',
    published: '2026-12-03',
    accessed: '2026-12-06',
    note: 'Comisión, diferencial mediano de 30 días y rentabilidad frente al S&P 500 al 31 de octubre de 2026.',
  },
  IBKR_COMISIONES: {
    id: 'ibkr-comisiones-acciones',
    short: 'IBKR, comisiones',
    title: 'Commissions: stocks, ETFs and warrants',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Plan IBKR Pro de precio fijo para acciones y ETF de Estados Unidos.',
  },
  MSCI_ACWI: RETURN_SOURCES.MSCI_ACWI,
  MSCI_EM: {
    id: 'msci-em-ficha',
    short: 'MSCI EM',
    title: 'MSCI Emerging Markets Index (USD): ficha del índice',
    publisher: 'MSCI',
    url: 'https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Rendimientos bruto y neto de 2025 y peso de cada país.',
  },
  SPIVA_2025: {
    id: 'investmentnews-spiva-2025',
    short: 'InvestmentNews',
    title: 'Active managers stumble again in 2025 as large caps dominate',
    publisher: 'InvestmentNews',
    url: 'https://investmentnews.com/equities/active-managers-stumble-again-in-2025-as-large-caps-dominate/265541',
    published: '2026-03-04',
    accessed: '2026-12-06',
    note: 'Nota de prensa sobre el informe SPIVA U.S. Year-End 2025 de S&P Dow Jones Indices. El informe original no se pudo abrir.',
  },
  SPIVA_MID_2026: {
    id: 'idea-farm-spiva-mitad-2026',
    short: 'The Idea Farm',
    title: 'SPIVA U.S. Mid-Year 2026',
    publisher: 'The Idea Farm',
    url: 'https://theideafarm.com/portfolio-management/spiva-u-s-mid-year-2026/',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Resumen de un tercero del informe de medio año de S&P Dow Jones Indices. El informe original no se pudo abrir.',
  },
  SSGA_UCITS: {
    id: 'ssga-etf-eeuu-o-ucits',
    short: 'State Street',
    title: 'Considerations for non-US investors: US ETFs vs Irish UCITS',
    publisher: 'State Street Investment Management',
    url: 'https://www.ssga.com/us/en/institutional/insights/considerations-for-non-us-investors-us-etfs-vs-irish-ucits',
    published: '2026-06-02',
    accessed: '2026-12-06',
    note: 'Fuente de un emisor de fondos. El texto del tratado entre Estados Unidos e Irlanda no se revisó.',
  },
  IRS_TRATADOS: {
    id: 'irs-tratados-de-renta',
    short: 'IRS, tratados',
    title: 'United States income tax treaties, A to Z',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z',
    published: '2026-01-03',
    accessed: '2026-12-06',
    note: 'Irlanda está en la lista; Costa Rica no.',
  },
  IRS_NO_RESIDENTES: {
    id: 'irs-no-residentes',
    short: 'IRS, no residentes',
    title: 'Taxation of nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/taxation-of-nonresident-aliens',
    published: '2026-02-17',
    accessed: '2026-12-06',
    note: 'Tasa fija de 30% sobre dividendos de fuente estadounidense, salvo tratado.',
  },
  IRS_PUB_515: {
    id: 'irs-publicacion-515',
    short: 'IRS, Pub. 515',
    title:
      'Publication 515: Withholding of tax on nonresident aliens and foreign entities',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/pub/irs-prior/p515--2026.pdf',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Edición para usar en 2026.',
  },
  IRS_SUCESIONES: {
    id: 'irs-sucesiones-no-residentes',
    short: 'IRS, sucesiones',
    title: 'Some nonresidents with U.S. assets must file estate tax returns',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/some-nonresidents-with-us-assets-must-file-estate-tax-returns',
    published: '2026-11-23',
    accessed: '2026-12-06',
  },
  IRS_706_NA: {
    id: 'irs-formulario-706-na',
    short: 'IRS, 706-NA',
    title: 'Instructions for Form 706-NA',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/instructions/i706na',
    published: '2026-04-30',
    accessed: '2026-12-06',
    note: 'Instrucciones revisadas en setiembre de 2025; página actualizada el 30 de abril de 2026.',
  },
  USC_2001: {
    id: 'usc-26-2001',
    short: '26 USC 2001',
    title: '26 U.S. Code § 2001: Imposition and rate of tax',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2001',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Texto vigente de la tabla de tarifas del impuesto sucesorio.',
  },
  USC_2104: {
    id: 'usc-26-2104',
    short: '26 USC 2104',
    title: '26 U.S. Code § 2104: Property within the United States',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2104',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Texto vigente: solo las acciones de sociedades estadounidenses cuentan como bienes situados en Estados Unidos.',
  },
  TAXES_FOR_EXPATS: {
    id: 'taxes-for-expats-impuesto-sucesorio',
    short: 'Taxes for Expats',
    title:
      'Impuesto sucesorio de Estados Unidos para extranjeros no residentes: exención y bienes situados en el país',
    publisher: 'Taxes for Expats',
    url: 'https://www.taxesforexpats.com/articles/non-us-citizens/nonresident-alien-estate-tax-exemption-us-situs-assets.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Firma de asesoría tributaria. Título descrito en español.',
  },
  LEY_10381: {
    id: 'ley-10381',
    short: 'Ley 10381',
    title: 'Ley 10381: modificación a la Ley 7092 del impuesto sobre la renta',
    publisher: 'La Gaceta n.º 180, copia publicada por EY',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-publicacion-ley-10-381.pdf',
    published: '2023-10-02',
    accessed: '2026-12-06',
  },
  KPMG_25796: {
    id: 'kpmg-expediente-25796',
    short: 'KPMG',
    title:
      'Newsflash del 29 de setiembre de 2026: proyecto sobre rentas pasivas de fuente extranjera',
    publisher: 'KPMG Costa Rica',
    url: 'https://kpmg.com/cr/es/insights/2026/09/newsflash-29-sep.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Resumen de un despacho; el texto del proyecto no se leyó.',
  },
  NACION_25796: {
    id: 'nacion-rentas-pasivas-2026',
    short: 'La Nación',
    title: 'Cómo se cobraría el impuesto a las rentas pasivas',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/como-se-cobraria-el-impuesto-a-las-rentas-pasivas/2F2BL27YZZDVRLWUQWQS5QVNBI/story/',
    published: '2026-09-24',
    accessed: '2026-12-06',
  },
  DELFINO_25796: {
    id: 'delfino-expediente-25796',
    short: 'Delfino.cr',
    title: 'Expediente 25.796: gravamen de rentas pasivas de fuente extranjera',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/asamblea/proyecto/25796',
    published: '2026-09-22',
    accessed: '2026-12-06',
    note: 'En la Comisión de Asuntos Hacendarios, sin dictamen.',
  },
  IBKR_PAISES: {
    id: 'ibkr-paises',
    short: 'IBKR, países',
    title: 'Available countries and territories',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/accounts/open-account-country-list.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  IBKR_PRIIPS: {
    id: 'ibkr-priips',
    short: 'IBKR, PRIIPs',
    title: 'PRIIPs regulation',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/support/faq/content/priips-regulation-1136192471',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  HAPI_TARIFAS: {
    id: 'hapi-comisiones',
    short: 'Hapi',
    title: "What are Hapi's commissions and fees?",
    publisher: 'Hapi',
    url: 'https://help.hapi.trade/en/articles/8976002-what-are-hapi-s-commissions-and-fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Incluye un método de depósito específico para Costa Rica.',
  },
  SCHWAB_INTERNACIONAL: {
    id: 'schwab-internacional-apertura',
    short: 'Schwab',
    title: 'Schwab One International: apertura de cuenta',
    publisher: 'Charles Schwab',
    url: 'https://international.schwab.com/open-account-intro',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Costa Rica aparece en el selector de país, lo que no confirma que la cuenta se apruebe.',
  },
  STOCKANALYSIS_VOO: {
    id: 'stockanalysis-voo',
    short: 'stockanalysis VOO',
    title: 'Vanguard S&P 500 ETF (VOO)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/voo/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
  },
  STOCKANALYSIS_QQQ: {
    id: 'stockanalysis-qqq',
    short: 'stockanalysis QQQ',
    title: 'Invesco QQQ Trust, Series 1 (QQQ)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/qqq/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor. La comisión de 0,18% queda por confirmar.',
  },
  STOCKANALYSIS_QQQM: {
    id: 'stockanalysis-qqqm',
    short: 'stockanalysis QQQM',
    title: 'Invesco NASDAQ 100 ETF (QQQM)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/qqqm/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
  },
  STOCKANALYSIS_VT: {
    id: 'stockanalysis-vt',
    short: 'stockanalysis VT',
    title: 'Vanguard Total World Stock ETF (VT)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vt/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
  },
  STOCKANALYSIS_VEA: {
    id: 'stockanalysis-vea',
    short: 'stockanalysis VEA',
    title: 'Vanguard FTSE Developed Markets ETF (VEA)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vea/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
  },
  STOCKANALYSIS_VWO: {
    id: 'stockanalysis-vwo',
    short: 'stockanalysis VWO',
    title: 'Vanguard FTSE Emerging Markets ETF (VWO)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/vwo/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
  },
  STOCKANALYSIS_BND: {
    id: 'stockanalysis-bnd',
    short: 'stockanalysis BND',
    title: 'Vanguard Total Bond Market ETF (BND)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/bnd/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor.',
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
  ISHARES_AGG: {
    id: 'ishares-agg',
    short: 'iShares AGG',
    title: 'iShares Core U.S. Aggregate Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239458/ishares-core-total-us-bond-market-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  JUSTETF_CSPX: {
    id: 'justetf-cspx',
    short: 'justETF CSPX',
    title: 'iShares Core S&P 500 UCITS ETF USD (Acc), IE00B5BMR087',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B5BMR087',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_VUAA: {
    id: 'justetf-vuaa',
    short: 'justETF VUAA',
    title: 'Vanguard S&P 500 UCITS ETF (USD) Accumulating, IE00BFMXXD54',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BFMXXD54',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_VUSA: {
    id: 'justetf-vusa',
    short: 'justETF VUSA',
    title: 'Vanguard S&P 500 UCITS ETF (USD) Distributing, IE00B3XXRP09',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3XXRP09',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_SPXS: {
    id: 'justetf-spxs',
    short: 'justETF SPXS',
    title: 'Invesco S&P 500 UCITS ETF Acc, IE00B3YCGJ38',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3YCGJ38',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor. Réplica sintética con permutas sin fondeo.',
  },
  JUSTETF_EQQQ: {
    id: 'justetf-eqqq',
    short: 'justETF EQQQ',
    title: 'Invesco EQQQ Nasdaq-100 UCITS ETF, IE0032077012',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE0032077012',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_CNDX: {
    id: 'justetf-cndx',
    short: 'justETF CNDX',
    title: 'iShares Nasdaq 100 UCITS ETF (Acc), IE00B53SZB19',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B53SZB19',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_VWRA: {
    id: 'justetf-vwra',
    short: 'justETF VWRA',
    title: 'Vanguard FTSE All-World UCITS ETF (USD) Accumulating, IE00BK5BQT80',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00BK5BQT80',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_VWRL: {
    id: 'justetf-vwrl',
    short: 'justETF VWRL',
    title: 'Vanguard FTSE All-World UCITS ETF (USD) Distributing, IE00B3RBWM25',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B3RBWM25',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_ISAC: {
    id: 'justetf-isac',
    short: 'justETF ISAC',
    title: 'iShares MSCI All Country World UCITS ETF USD (Acc), IE00B6R52259',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B6R52259',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
  },
  JUSTETF_IWDA: {
    id: 'justetf-iwda',
    short: 'justETF IWDA',
    title: 'iShares Core MSCI World UCITS ETF USD (Acc), IE00B4L5Y983',
    publisher: 'justETF',
    url: 'https://www.justetf.com/en/etf-profile.html?isin=IE00B4L5Y983',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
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
    note: 'Portal de datos; no es el folleto del emisor.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  ETF: {
    id: 'etf',
    term: 'ETF',
    definition:
      'Fondo cotizado en bolsa (exchange-traded fund): un fondo de inversión cuyas participaciones se compran y se venden en una bolsa como si fueran acciones.',
  },
  FONDO_MUTUO: {
    id: 'fondo-mutuo',
    term: 'Fondo mutuo',
    definition:
      'Fondo de inversión que no cotiza en bolsa. Se compra y se reembolsa con la administradora, una vez al día, al valor calculado al cierre. En inglés, mutual fund.',
  },
  VALOR_LIQUIDATIVO: {
    id: 'valor-liquidativo',
    term: 'Valor liquidativo (NAV)',
    definition:
      'Valor de todos los títulos de un fondo, menos sus deudas, dividido entre el número de participaciones. En inglés, net asset value. En los fondos locales se le llama valor de la participación.',
  },
  PARTICIPANTE_AUTORIZADO: {
    id: 'participante-autorizado',
    term: 'Participante autorizado',
    definition:
      'Institución financiera con contrato para crear y reembolsar participaciones de un ETF en bloques grandes, a cambio de la canasta de valores o de efectivo.',
  },
  PRIMA_Y_DESCUENTO: {
    id: 'prima-y-descuento',
    term: 'Prima y descuento',
    definition:
      'Distancia entre el precio de un ETF en bolsa y su valor liquidativo. Hay prima cuando el precio está por encima y descuento cuando está por debajo.',
  },
  GASTOS_CORRIENTES: {
    id: 'gastos-corrientes',
    term: 'Gastos corrientes (TER)',
    definition:
      'Porcentaje del patrimonio que un fondo cobra cada año por administrarlo. En Estados Unidos se llama expense ratio. Se descuenta del valor del fondo día a día.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-precios',
    term: 'Diferencial',
    definition:
      'Distancia entre el mejor precio al que alguien compra y el mejor precio al que alguien vende. En inglés, spread.',
  },
  ORDEN_MERCADO: {
    id: 'orden-a-mercado',
    term: 'Orden a mercado',
    definition:
      'Orden de comprar o vender de inmediato al mejor precio disponible. En inglés, market order.',
  },
  ORDEN_LIMITE: {
    id: 'orden-limite',
    term: 'Orden límite',
    definition:
      'Orden que fija el precio máximo de compra o el mínimo de venta. Puede no ejecutarse. En inglés, limit order.',
  },
  DIFERENCIA_DE_SEGUIMIENTO: {
    id: 'diferencia-de-seguimiento',
    term: 'Diferencia de seguimiento',
    definition:
      'Rendimiento de un fondo menos el de su índice en un mismo periodo. Resume los costos que ocurren dentro del fondo. En inglés, tracking difference.',
  },
  ACUMULACION: {
    id: 'clase-de-acumulacion',
    term: 'Clase de acumulación',
    definition:
      'Clase de un fondo que reinvierte adentro los dividendos o intereses que recibe, en lugar de pagarlos. Suele llevar la abreviatura Acc.',
  },
  DISTRIBUCION: {
    id: 'clase-de-distribucion',
    term: 'Clase de distribución',
    definition:
      'Clase de un fondo que paga en efectivo los dividendos o intereses que recibe, por lo general cada trimestre o cada mes. Suele llevar la abreviatura Dist.',
  },
  DOMICILIO: {
    id: 'domicilio-del-fondo',
    term: 'Domicilio del fondo',
    definition:
      'País donde está constituido un fondo. Define qué regulación lo cubre y qué impuestos se retienen entre los valores de la cartera y el inversionista.',
  },
  UCITS: {
    id: 'ucits',
    term: 'UCITS',
    definition:
      'Norma de la Unión Europea para fondos que se venden al público. Muchos ETF europeos son UCITS domiciliados en Irlanda.',
  },
  RETENCION: {
    id: 'retencion-sobre-dividendos',
    term: 'Retención sobre dividendos',
    definition:
      'Impuesto que el país de la empresa cobra sobre un dividendo antes de que llegue a un inversionista o a un fondo extranjero.',
  },
  REPLICA: {
    id: 'replica-de-un-indice',
    term: 'Réplica',
    definition:
      'Manera en que un fondo copia su índice: comprando todos sus valores (física completa), una muestra (muestreo) o contratando su rendimiento con un banco (sintética).',
  },
  GESTION_ACTIVA: {
    id: 'gestion-activa',
    term: 'Gestión activa',
    definition:
      'Estilo de fondo en el que un gestor escoge qué comprar y cuándo, con la meta de superar a un índice. Lo contrario es un fondo indexado, que se limita a copiarlo.',
  },
  ISIN: {
    id: 'isin',
    term: 'ISIN',
    definition:
      'Código de doce caracteres que identifica un valor en cualquier bolsa. Las dos primeras letras son el país del emisor: IE para Irlanda, US para Estados Unidos.',
  },
} satisfies Record<string, GlossaryTerm>

/* ── what an ETF is ── */

export const FUND_TYPE_COLUMNS: CompareColumn[] = [
  { id: 'etf', label: 'ETF' },
  { id: 'mutuo', label: 'Fondo mutuo extranjero' },
  { id: 'local', label: 'Fondo de inversión local abierto' },
]

export const FUND_TYPE_ROWS: CompareRow[] = [
  {
    id: 'compra',
    label: 'Dónde se compra',
    cells: {
      etf: 'En una bolsa, por medio de un bróker o un puesto de bolsa.',
      mutuo: 'Con la administradora o con un distribuidor.',
      local: 'Con la sociedad administradora (SAFI).',
    },
  },
  {
    id: 'precio',
    label: 'Cuándo se fija el precio',
    cells: {
      etf: 'Durante toda la sesión, en cada transacción.',
      mutuo: 'Una vez al día, al cierre.',
      local: 'Una vez al día, con el valor de la participación.',
    },
  },
  {
    id: 'contenido',
    label: 'Qué tiene adentro',
    cells: {
      etf: 'La canasta de un índice, o lo que escoja el gestor.',
      mutuo: 'Lo que escoja el gestor, o la canasta de un índice.',
      local: 'Depende del objetivo: mercado de dinero, ingreso o crecimiento.',
    },
  },
  {
    id: 'costos',
    label: 'Costos',
    cells: {
      etf: 'Comisión anual del fondo, comisión del bróker y diferencial entre compra y venta.',
      mutuo: 'Comisión anual; algunos cobran por entrar o por salir.',
      local: 'Comisión de administración anual, detallada en el prospecto.',
    },
  },
  {
    id: 'salida',
    label: 'Cómo se sale',
    cells: {
      etf: 'Vendiendo en bolsa al precio del momento.',
      mutuo: 'Pidiendo el reembolso a la administradora.',
      local: 'Pidiendo el reembolso a la SAFI.',
    },
  },
  {
    id: 'supervisor',
    label: 'Quién lo supervisa',
    cells: {
      etf: 'El regulador del país donde está domiciliado.',
      mutuo: 'El regulador del país donde está domiciliado.',
      local: 'SUGEVAL.',
    },
  },
]

/** Chacón (FIMVA), industry figures for March 2026. */
export const LOCAL_FUND_INDUSTRY = {
  managers: 12,
  funds: 98,
  open: 71,
  closed: 27,
}

/**
 * La Nación, 28 October 2026: book value of one participation in BCR SAFI's
 * closed real-estate fund before and after the 27 October buy-back, and the
 * market price, which did not move (US$).
 */
export const BCR_FUND_BOOK = {
  date: '2026-10-27',
  before: 1_008,
  after: 1_221,
  price: 600,
}

/* ── creation and redemption ── */

export const ARBITRAGE_FIELDS: SliderDefinition<ArbitrageFieldId>[] = [
  {
    id: 'gap',
    label: 'Prima (+) o descuento (−) de partida',
    min: -0.015,
    max: 0.015,
    step: 0.001,
    initial: 0.008,
    format: 'signed-percent',
  },
  {
    id: 'cost',
    label: 'Costo de arbitrar (supuesto)',
    min: 0.0005,
    max: 0.005,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

/** Example values for the arbitrage model; none describes a real fund. */
export const ARBITRAGE_NAV = 100
export const ARBITRAGE_SHARES = 10_000_000
/** Size of one creation unit in the example. */
export const ARBITRAGE_UNIT = 50_000
/** Creation units traded for each percentage point of gap that closes. */
export const ARBITRAGE_UNITS_PER_POINT = 20
/** Share of the still-profitable gap that one round of arbitrage closes. */
export const ARBITRAGE_PULL = 0.6
/** Below this leftover (0.01%) the gap counts as closed. */
export const ARBITRAGE_TICK = 0.0001
export const ARBITRAGE_MAX_ROUNDS = 12

/** The price-versus-basket drawing, in SVG units. */
export const TRACK_WIDTH = 420
export const TRACK_HEIGHT = 124
export const TRACK_PAD = 34
export const TRACK_AXIS_Y = 70
export const TRACK_BAND_HEIGHT = 30
/** The drawing covers this much premium or discount on each side. */
export const TRACK_SPAN = 0.02
export const TRACK_TICK = 0.015

/* ── costs ── */

export const FEE_FIELDS: SliderDefinition<FeeFieldId>[] = [
  {
    id: 'initial',
    label: 'Monto inicial',
    min: 0,
    max: 50_000,
    step: 1_000,
    initial: 5_000,
    format: 'dollars',
  },
  {
    id: 'monthly',
    label: 'Aporte mensual',
    min: 0,
    max: 1_000,
    step: 25,
    initial: 200,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Plazo',
    min: 5,
    max: 40,
    step: 1,
    initial: 30,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Rendimiento bruto anual (supuesto)',
    min: 0.02,
    max: 0.1,
    step: 0.005,
    initial: 0.07,
    format: 'percent',
  },
  {
    id: 'feeA',
    label: 'Comisión anual del fondo A',
    min: 0,
    max: 0.025,
    step: 0.0001,
    initial: 0.0007,
    format: 'percent-fine',
  },
  {
    id: 'feeB',
    label: 'Comisión anual del fondo B',
    min: 0,
    max: 0.025,
    step: 0.0001,
    initial: 0.01,
    format: 'percent-fine',
  },
]

export const FEE_SERIES: ChartSeries[] = [
  { key: 'fondoA', label: 'Fondo A', color: 'signal' },
  { key: 'fondoB', label: 'Fondo B', color: 'alt' },
  { key: 'aportado', label: 'Total aportado', color: 'muted', dashed: true },
]

/** Balance used to turn a yearly fee into dollars in the prose (US$). */
export const COST_EXAMPLE_BALANCE = 10_000
/** A monthly purchase, to show how a minimum commission weighs (US$). */
export const SMALL_ORDER = 200

/** iShares and State Street fund pages, 3 and 4 December 2026. */
export const SP500_FUND_FEES = { ivv: 0.0003, spy: 0.000945 }
/** 30-day median bid-ask spread published on the same pages. */
export const SP500_FUND_SPREADS = { ivv: 0.0001, spy: 0 }
/** IBKR Pro Fixed for US shares and ETFs, read on 6 December 2026 (US$). */
export const IBKR_FIXED_COMMISSION = { perShare: 0.005, minimum: 1 }
/** State Street SPY page: annualised returns for the ten years to 31 October 2026. */
export const SPY_TRACKING = {
  asOf: '2026-10-31',
  fund: 0.1529,
  index: 0.1544,
}
/** MSCI fact sheets: 2025 returns before and after withholding tax on dividends. */
export const MSCI_GROSS_NET_2025 = {
  acwiGross: 0.2287,
  acwiNet: 0.2234,
  emGross: 0.3436,
  emNet: 0.3357,
}
/** Share of active US funds that trailed their index, as reported in SPIVA_2025 and SPIVA_MID_2026. */
export const SPIVA_TRAILING = {
  largeCap2025: 0.79,
  largeCap2024: 0.65,
  smallCap2025: 0.41,
  /** Average across the US equity categories in 2025. */
  equityAverage2025: 0.62,
  largeCapFirstHalf2026: 0.67,
}

/* ── accumulating and distributing ── */

/** justETF, 6 December 2026: both classes of Vanguard's Irish S&P 500 fund. */
export const VANGUARD_SP500_UCITS_FEE = 0.0007
/** State Street: share of its income a US fund must pay out. */
export const US_FUND_PAYOUT_FLOOR = 0.9

export const INCOME_COLUMNS: CompareColumn[] = [
  { id: 'acumula', label: 'Acumulación (Acc)' },
  { id: 'reparte', label: 'Distribución (Dist)' },
]

export const INCOME_ROWS: CompareRow[] = [
  {
    id: 'dividendos',
    label: 'Dividendos',
    cells: {
      acumula: 'El fondo los reinvierte adentro.',
      reparte: 'Llegan en efectivo a su cuenta.',
    },
  },
  {
    id: 'reinversion',
    label: 'Reinvertir',
    cells: {
      acumula: 'Ocurre sola, sin comisiones de corretaje.',
      reparte: 'Le toca a usted: cada compra paga comisión y diferencial.',
    },
  },
  {
    id: 'ingreso',
    label: 'Ingreso periódico',
    cells: {
      acumula: 'No hay. Para sacar plata se venden participaciones.',
      reparte: 'Sí, sin vender nada.',
    },
  },
  {
    id: 'retencion',
    label: 'Retención dentro del fondo',
    cells: {
      acumula: 'La misma que en la otra clase.',
      reparte: 'La misma que en la otra clase.',
    },
  },
  {
    id: 'oferta',
    label: 'Dónde existe',
    cells: {
      acumula:
        'En fondos UCITS. Los ETF de Estados Unidos, por lo general, no la ofrecen.',
      reparte: 'En fondos UCITS y en los ETF de Estados Unidos.',
    },
  },
]

/* ── domicile ── */

/** IRS: flat rate on US-source dividends paid to a non-resident with no treaty. */
export const US_DIVIDEND_WITHHOLDING = 0.3
/** State Street (2 June 2026): rate an Irish fund bears on US dividends under the US–Ireland treaty. */
export const IRISH_FUND_WITHHOLDING = 0.15
/** IRS: US-situated assets above this amount oblige a non-resident's estate to file Form 706-NA (US$). */
export const US_ESTATE_THRESHOLD = 60_000
/** Form 706-NA instructions: unified credit for non-residents (US$). */
export const US_ESTATE_CREDIT = 13_000
/** 26 USC 2001(c): estate tax rate schedule. */
export const US_ESTATE_BRACKETS: EstateBracket[] = [
  { upTo: 10_000, rate: 0.18 },
  { upTo: 20_000, rate: 0.2 },
  { upTo: 40_000, rate: 0.22 },
  { upTo: 60_000, rate: 0.24 },
  { upTo: 80_000, rate: 0.26 },
  { upTo: 100_000, rate: 0.28 },
  { upTo: 150_000, rate: 0.3 },
  { upTo: 250_000, rate: 0.32 },
  { upTo: 500_000, rate: 0.34 },
  { upTo: 750_000, rate: 0.37 },
  { upTo: 1_000_000, rate: 0.39 },
  { upTo: Infinity, rate: 0.4 },
]
export const US_ESTATE_RATE_RANGE = { lowest: 0.18, highest: 0.4 }
/** Rate the pending bill 25.796 would charge on foreign passive income. */
export const BILL_25796_RATE = 0.15

/** State Street SPY page, 3 December 2026: the dividend yield of the S&P 500. */
export const SP500_DIVIDEND_YIELD = { rate: 0.0115, asOf: '2026-12-03' }

/**
 * The worked example, in US$: an assumed yield (the researcher's figure, near
 * the index yield above) and a balance. The comparator starts from it.
 */
export const DOMICILE_EXAMPLE = { dividendYield: 0.0112, balance: 100_000 }

export const DOMICILE_FIELDS: SliderDefinition<DomicileFieldId>[] = [
  {
    id: 'dividendYield',
    label: 'Dividendo anual del fondo (supuesto)',
    min: 0,
    max: 0.05,
    step: 0.0001,
    initial: DOMICILE_EXAMPLE.dividendYield,
    format: 'percent-fine',
  },
  {
    id: 'balance',
    label: 'Saldo en el fondo',
    min: 5_000,
    max: 500_000,
    step: 5_000,
    initial: DOMICILE_EXAMPLE.balance,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Años con el fondo',
    min: 1,
    max: 30,
    step: 1,
    initial: 20,
    format: 'years',
  },
]

export const DOMICILE_SERIES: ChartSeries[] = [
  { key: 'eeuu', label: 'Fondo domiciliado en EE. UU.', color: 'alt' },
  { key: 'irlanda', label: 'Fondo domiciliado en Irlanda', color: 'signal' },
]

/** Holding used to show the estate tax in the prose (US$). */
export const ESTATE_EXAMPLE = 200_000

/** Fees: VOO from an aggregator; CSPX and SPYL from justETF, 6 December 2026. */
export const DOMICILE_EXAMPLE_FUNDS: DomicileExampleFund[] = [
  {
    id: 'voo',
    label: 'EE. UU. (VOO)',
    withholding: US_DIVIDEND_WITHHOLDING,
    fee: 0.0003,
  },
  {
    id: 'cspx',
    label: 'Irlanda (CSPX)',
    withholding: IRISH_FUND_WITHHOLDING,
    fee: 0.0007,
  },
  {
    id: 'spyl',
    label: 'Irlanda (SPYL)',
    withholding: IRISH_FUND_WITHHOLDING,
    fee: 0.0003,
  },
]

export const DOMICILE_COLUMNS: CompareColumn[] = [
  { id: 'eeuu', label: 'Domiciliado en Estados Unidos' },
  { id: 'irlanda', label: 'Domiciliado en Irlanda (UCITS)' },
]

export const DOMICILE_ROWS: CompareRow[] = [
  {
    id: 'dividendos',
    label: 'Dividendos de acciones de EE. UU.',
    cells: {
      eeuu: 'El fondo los recibe completos. Usted pierde 30% cuando el fondo le paga.',
      irlanda:
        'El fondo pierde 15% al recibirlos. Lo que reparte le llega sin retención irlandesa.',
    },
  },
  {
    id: 'sucesion',
    label: 'Impuesto sucesorio de EE. UU.',
    cells: {
      eeuu: 'Cuenta como bien en EE. UU. Si esos bienes pasan de $60 000, la sucesión debe declarar.',
      irlanda: 'Por lo general, no cuenta como bien en EE. UU.',
    },
  },
  {
    id: 'acumulacion',
    label: 'Clases de acumulación',
    cells: {
      eeuu: 'Por lo general, no hay.',
      irlanda: 'Sí, junto a las de distribución.',
    },
  },
  {
    id: 'comision',
    label: 'Comisión, fondos del S&P 500',
    cells: {
      eeuu: 'De 0,03% a 0,0945% al año.',
      irlanda: 'De 0,03% a 0,07% al año.',
    },
  },
  {
    id: 'liquidez',
    label: 'Liquidez en pantalla',
    cells: {
      eeuu: 'Más profunda, con diferenciales más estrechos.',
      irlanda:
        'Puede verse menor y con diferenciales más anchos, porque la negociación se reparte entre varias bolsas europeas.',
    },
  },
  {
    id: 'acceso',
    label: 'Dónde se compra',
    cells: {
      eeuu: 'En un bróker con acceso a bolsas de Estados Unidos.',
      irlanda: 'En un bróker con acceso a bolsas europeas.',
    },
  },
  {
    id: 'moneda',
    label: 'Moneda de cotización',
    cells: {
      eeuu: 'Dólares.',
      irlanda:
        'Dólares, euros o libras, según la bolsa. Pagar en otra moneda suma un costo de cambio.',
    },
  },
]

/* ── fund finder ── */

export const EXPOSURE_OPTIONS: ChoiceOption<ExposureFilter>[] = [
  { value: 'todas', label: 'Todos' },
  { value: 'sp500', label: 'S&P 500' },
  { value: 'nasdaq100', label: 'Nasdaq-100' },
  { value: 'mundo', label: 'Mundo' },
  { value: 'desarrollados', label: 'Desarrollados' },
  { value: 'emergentes', label: 'Emergentes' },
  { value: 'bonos', label: 'Bonos' },
]

export const DOMICILE_OPTIONS: ChoiceOption<DomicileFilter>[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'eeuu', label: 'Estados Unidos' },
  { value: 'irlanda', label: 'Irlanda' },
]

export const POLICY_OPTIONS: ChoiceOption<PolicyFilter>[] = [
  { value: 'todas', label: 'Todos' },
  { value: 'acumula', label: 'Acumula' },
  { value: 'reparte', label: 'Reparte' },
]

export const DOMICILE_LABELS: Record<Domicile, string> = {
  eeuu: 'EE. UU.',
  irlanda: 'Irlanda',
}

export const POLICY_LABELS: Record<IncomePolicy, string> = {
  acumula: 'Acumula',
  reparte: 'Reparte',
}

/**
 * Reference funds by exposure. Fees, launch dates and income policy as read
 * on the page each row cites: issuer pages on 3 and 4 December 2026, Stock
 * Analysis in early December 2026 and justETF on 6 December 2026.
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
    payout: 'trimestral',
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
    payout: 'trimestral',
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
    payout: 'trimestral',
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
    detail: 'ISIN IE00B5BMR087. Réplica física completa.',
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
    detail: 'ISIN IE00BFMXXD54. Réplica física completa.',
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
    payout: 'trimestral',
    detail: 'ISIN IE00B3XXRP09. Réplica física completa.',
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
    detail: 'ISIN IE000XZSV718. Réplica física completa.',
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
    detail: 'ISIN IE00B3YCGJ38. Réplica sintética con permutas (swaps).',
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
    payout: 'trimestral',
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
    payout: 'trimestral',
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
    payout: 'trimestral',
    detail: 'ISIN IE0032077012. Réplica física completa.',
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
    detail: 'ISIN IE00B53SZB19. Réplica física completa.',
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
    payout: 'trimestral',
    detail: 'Incluye empresas pequeñas.',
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
    detail: 'ISIN IE00BK5BQT80. Réplica física por muestreo.',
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
    payout: 'trimestral',
    detail: 'ISIN IE00B3RBWM25. Réplica física por muestreo.',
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
    detail: 'ISIN IE00B6R52259. Réplica física por muestreo.',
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
    payout: 'trimestral',
    detail: 'Sin Estados Unidos.',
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
    payout: 'semestral',
    detail: 'Sin Estados Unidos ni Canadá.',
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
      'ISIN IE00B4L5Y983. Réplica física por muestreo. Incluye Estados Unidos.',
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
    payout: 'trimestral',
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
    payout: 'semestral',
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
    detail: 'ISIN IE00BKM4GZ66. Réplica física completa.',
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
    detail: 'ISIN IE00BK5BR733. Réplica física completa.',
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
    payout: 'trimestral',
    detail: 'ISIN IE00B3VVMM84. Réplica física completa.',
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
    payout: 'mensual',
    detail: 'Bonos en dólares con grado de inversión.',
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
    payout: 'mensual',
    detail: 'Bonos en dólares con grado de inversión.',
    source: SOURCES.ISHARES_AGG,
  },
  {
    id: 'aggu',
    tickers: 'AGGU',
    name: 'iShares Core Global Aggregate Bond UCITS ETF USD Hedged (Acc)',
    index: 'Bloomberg Global Aggregate, cubierto a dólares',
    exposure: 'bonos',
    domicile: 'irlanda',
    fee: 0.001,
    inception: '2017-11-21',
    policy: 'acumula',
    detail: 'ISIN IE00BZ043R46. Réplica física por muestreo.',
    source: SOURCES.JUSTETF_AGGU,
  },
  {
    id: 'vagu',
    tickers: 'VAGU',
    name: 'Vanguard Global Aggregate Bond UCITS ETF USD Hedged Accumulating',
    index:
      'Bloomberg Global Aggregate Float Adjusted and Scaled, cubierto a dólares',
    exposure: 'bonos',
    domicile: 'irlanda',
    fee: 0.0008,
    inception: '2019-06-18',
    policy: 'acumula',
    detail: 'ISIN IE00BG47KJ78. Réplica física por muestreo.',
    source: SOURCES.JUSTETF_VAGU,
  },
]

/** justETF, 6 December 2026: positions held by VWRA, which samples its index. */
export const VWRA_HOLDINGS = 3_559

/* ── fact-sheet drill ── */

/** An invented fund. Nothing here describes a real product. */
export const SHEET_FUND = {
  name: 'Guaria Global Acciones UCITS ETF USD (Acc)',
  ticker: 'EJEM',
  disclaimer:
    'Ficha inventada para practicar. El fondo, su índice y todas las cifras son ficticios.',
}

export const SHEET_LINES: SheetLine[] = [
  { id: 'isin', label: 'ISIN', value: 'IE00EJEMPLO1' },
  { id: 'domicilio', label: 'Domicilio del fondo', value: 'Irlanda' },
  {
    id: 'indice',
    label: 'Índice de referencia',
    value: 'Guaria Global de Acciones (neto)',
  },
  { id: 'gastos', label: 'Gastos corrientes (TER)', value: '0,15% al año' },
  { id: 'ingresos', label: 'Uso de los ingresos', value: 'Acumulación' },
  { id: 'replica', label: 'Método de réplica', value: 'Física, por muestreo' },
  { id: 'moneda', label: 'Moneda base del fondo', value: 'Dólares (USD)' },
  {
    id: 'cotizacion',
    label: 'Bolsas y monedas de cotización',
    value: 'Londres (USD y GBP), Fráncfort (EUR)',
  },
  { id: 'patrimonio', label: 'Patrimonio', value: '$2 400 millones' },
  { id: 'inicio', label: 'Fecha de lanzamiento', value: '14 de marzo de 2019' },
  {
    id: 'rentabilidad',
    label: 'Rentabilidad anual a 5 años',
    value: 'Fondo 8,90%. Índice 9,10%.',
  },
  { id: 'prestamo', label: 'Préstamo de valores', value: 'Sí' },
]

export const SHEET_QUESTIONS: SheetQuestion[] = [
  {
    id: 'costo',
    prompt: '¿Qué renglón dice cuánto cobra el fondo cada año?',
    answers: ['gastos'],
    explanation:
      'Los gastos corrientes (TER) de 0,15% equivalen a $1,50 al año por cada $1 000 invertidos. No llega un cobro aparte: el fondo los descuenta de su patrimonio día a día.',
  },
  {
    id: 'indice',
    prompt: '¿Qué renglón dice qué mercado copia el fondo?',
    answers: ['indice'],
    explanation:
      'El índice de referencia define qué hay adentro. La palabra «neto» indica que el índice ya descuenta los impuestos retenidos sobre dividendos, así que la comparación con el fondo es pareja.',
  },
  {
    id: 'domicilio',
    prompt: '¿Qué renglón dice en qué país está constituido el fondo?',
    answers: ['domicilio', 'isin'],
    explanation:
      'El domicilio es Irlanda, y el ISIN lo confirma porque empieza con IE. La bolsa donde cotiza y la moneda base no cambian el domicilio.',
  },
  {
    id: 'dividendos',
    prompt: '¿Qué renglón dice qué pasa con los dividendos?',
    answers: ['ingresos'],
    explanation:
      'Acumulación: el fondo reinvierte los dividendos y usted no recibe efectivo. En una clase de distribución este renglón diría «Distribución» y la frecuencia de pago.',
  },
  {
    id: 'seguimiento',
    prompt:
      '¿Con qué renglón se calcula cuánto quedó el fondo por debajo de su índice?',
    answers: ['rentabilidad'],
    explanation:
      'El índice rindió 9,10% anual y el fondo 8,90%: una diferencia de seguimiento de 0,20 puntos al año. Supera el TER de 0,15%, así que hubo costos fuera de la comisión.',
  },
  {
    id: 'moneda',
    prompt: '¿Qué renglón dice en qué monedas se puede comprar?',
    answers: ['cotizacion'],
    explanation:
      'Se compra en dólares, libras o euros según la bolsa. Esa es la moneda del pago. El valor del fondo sigue dependiendo de las acciones que tiene adentro, sin importar en qué moneda cotice.',
  },
]

/* ── review: key points and quiz ── */

export const KEY_POINTS = [
  'Un ETF es un fondo que cotiza en bolsa. Los participantes autorizados crean y reembolsan participaciones, y ese arbitraje mantiene el precio cerca del valor de la canasta.',
  'El costo de tener un ETF suma la comisión anual, el diferencial, la comisión del bróker y los impuestos retenidos adentro. La diferencia de seguimiento frente al índice resume lo que pasa dentro del fondo.',
  'La comisión se cobra todos los años sobre el saldo acumulado. Con los supuestos iniciales del simulador, pagar 1% en lugar de 0,07% durante 30 años deja el saldo final cerca de 18% más abajo.',
  'Al 6 de diciembre de 2026, quien vive en Costa Rica sin ser ciudadano ni residente de Estados Unidos pierde 30% de los dividendos de un fondo domiciliado en ese país, y su sucesión debe declarar allá si sus bienes estadounidenses pasan de $60 000. Un fondo irlandés pierde 15% de los dividendos estadounidenses dentro del fondo, ofrece clases de acumulación y suele mostrar menos liquidez en pantalla.',
  'La ficha trae lo necesario para comparar dos fondos: comisión, índice, domicilio, uso de los dividendos y rendimiento frente al índice. El ticker cambia de una bolsa a otra; el ISIN no.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'prima',
    prompt:
      'Un ETF cotiza 0,8% por encima del valor de su canasta y arbitrar cuesta 0,1%. ¿Qué hace un participante autorizado?',
    options: [
      {
        id: 'a',
        text: 'Compra la canasta, la entrega al fondo a cambio de participaciones nuevas y las vende en bolsa.',
      },
      {
        id: 'b',
        text: 'Compra participaciones en bolsa y pide su reembolso al fondo.',
      },
      { id: 'c', text: 'Espera a que el fondo baje su comisión.' },
      { id: 'd', text: 'Nada, porque una prima no deja ganancia.' },
    ],
    answer: 'a',
    explanation:
      'Con prima, crear participaciones y venderlas deja la brecha menos el costo. Esa oferta adicional baja el precio hasta que la prima ya no cubre el costo de arbitrar. Con descuento se hace el camino inverso.',
  },
  {
    id: 'seguimiento',
    prompt:
      'Un fondo cobra 0,15% al año y en cinco años rindió 0,20 puntos menos por año que su índice. ¿Qué indica eso?',
    options: [
      { id: 'a', text: 'Que la comisión real es de 0,35% al año.' },
      { id: 'b', text: 'Que el índice ya trae descontada la comisión.' },
      {
        id: 'c',
        text: 'Que hubo costos fuera de la comisión, como impuestos retenidos o costos de negociación dentro del fondo.',
      },
      { id: 'd', text: 'Que el precio en bolsa está mal calculado.' },
    ],
    answer: 'c',
    explanation:
      'La diferencia de seguimiento junta todo lo que ocurre dentro del fondo. Si es mayor que la comisión, el resto viene de impuestos retenidos sobre dividendos, de costos de negociación o de una réplica imperfecta.',
  },
  {
    id: 'comision-compuesta',
    prompt:
      'Dos fondos siguen el mismo índice. Uno cobra 0,07% al año y el otro 1%. Tras 30 años de aportes mensuales, la diferencia de saldo…',
    options: [
      { id: 'a', text: 'Es de 0,93% del saldo final.' },
      {
        id: 'b',
        text: 'Pasa del 10% del saldo final, porque el costo se descuenta todos los años sobre un saldo cada vez mayor.',
      },
      {
        id: 'c',
        text: 'Desaparece, porque el fondo caro siempre rinde más.',
      },
      { id: 'd', text: 'Depende solo del monto inicial.' },
    ],
    answer: 'b',
    explanation:
      'Con $5 000 iniciales, $200 al mes y un rendimiento bruto supuesto de 7% anual, el fondo de 1% termina cerca de 18% por debajo del de 0,07%. Con otros supuestos cambia el porcentaje, pero el fondo más caro siempre termina más abajo.',
  },
  {
    id: 'domicilio',
    prompt:
      'Una persona que vive en Costa Rica, sin ciudadanía ni residencia de Estados Unidos, tiene $150 000 en un ETF del S&P 500 domiciliado en Estados Unidos. Al 6 de diciembre de 2026, ¿qué describe su situación frente a ese país?',
    options: [
      {
        id: 'a',
        text: 'No hay retención, porque Costa Rica y Estados Unidos tienen tratado.',
      },
      {
        id: 'b',
        text: 'Sus dividendos llevan 15% de retención y no hay impuesto sucesorio.',
      },
      { id: 'c', text: 'Solo paga impuestos si vende con ganancia.' },
      {
        id: 'd',
        text: 'Sus dividendos llevan 30% de retención y, si muere, su sucesión debe declarar porque el saldo pasa de $60 000.',
      },
    ],
    answer: 'd',
    explanation:
      'Sin tratado, la retención sobre dividendos es de 30%. Las participaciones de un fondo estadounidense son bienes situados en Estados Unidos, y por encima de $60 000 la sucesión de un no residente debe presentar declaración. Confirme su propio caso con un profesional en tributación.',
  },
  {
    id: 'acumulacion',
    prompt:
      '¿Qué distingue a una clase de acumulación de una de distribución del mismo fondo?',
    options: [
      { id: 'a', text: 'La de acumulación sigue otro índice.' },
      {
        id: 'b',
        text: 'La de acumulación reinvierte los dividendos dentro del fondo en lugar de pagarlos en efectivo.',
      },
      {
        id: 'c',
        text: 'La de acumulación no soporta retención en ningún país.',
      },
      { id: 'd', text: 'La de distribución cobra una comisión mayor.' },
    ],
    answer: 'b',
    explanation:
      'Las dos clases tienen la misma cartera. Cambia el destino del dividendo: una lo reinvierte y la otra lo paga. Acumular no evita la retención que ocurre antes de que el dividendo llegue al fondo.',
  },
]
