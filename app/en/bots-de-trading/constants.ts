import type {
  BotPart,
  ControlId,
  FlagAd,
  FlagCategory,
  GapFieldId,
  GapScenarioId,
  KeyOptionId,
  KeyReach,
  KeySeverity,
  ReachText,
  SeverityStyle,
  SourceGroup,
  StopReason,
  ToggleOption,
} from '@/app/(es)/bots-de-trading/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bots-de-trading'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'piezas',
    title: 'A bot is six parts, and each one fails in its own way',
  },
  {
    id: 'acceso',
    title:
      'From Costa Rica, the way in is the API of a broker or a crypto platform',
  },
  { id: 'limites', title: 'The limits are written before the first order' },
  {
    id: 'llaves',
    title: 'An API key opens the whole account if you let it',
  },
  { id: 'mercado-real', title: 'The real market does not wait for the bot' },
  {
    id: 'reglas-y-estafas',
    title: 'The rules that reach a bot and the scams that use the word',
  },
  { id: 'repaso', title: 'Review' },
]

export const SOURCES = {
  RTS_6: {
    id: 'eur-lex-rts-6',
    short: 'RTS 6',
    title: 'Commission Delegated Regulation (EU) 2017/589 (RTS 6)',
    publisher: 'European Union (EUR-Lex)',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32017R0589',
    published: '2016-07-19',
    accessed: '2026-12-07',
    note: 'Controls the European Union requires of investment firms that trade with algorithms. Published in the Official Journal on March 31, 2017. Not in force in Costa Rica.',
  },
  SEC_KNIGHT_2013: {
    id: 'sec-knight-capital-2013',
    short: 'SEC',
    title: 'Release No. 34-70694: Knight Capital Americas LLC',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf',
    published: '2013-10-16',
    accessed: '2026-12-07',
    note: 'Administrative order on the events of August 1, 2012, paragraphs 13 to 28.',
  },
  SEC_KNIGHT_ACUERDO: {
    id: 'sec-knight-capital-comunicado-2013',
    short: 'SEC',
    title: 'Press Release 2013-222',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/press-releases/2013-222',
    published: '2013-10-16',
    accessed: '2026-12-07',
    note: 'Knight Capital settlement: $12 million to settle the charges of violating the market access rule (15c3-5) and Regulation SHO, without admitting or denying the findings.',
  },
  SEC_CFTC_2010: {
    id: 'sec-cftc-6-de-mayo-2010',
    short: 'SEC and CFTC',
    title: 'Findings Regarding the Market Events of May 6, 2010',
    publisher:
      'U.S. Securities and Exchange Commission and Commodity Futures Trading Commission',
    url: 'https://www.sec.gov/files/marketevents-report.pdf',
    published: '2010-09-30',
    accessed: '2026-12-07',
  },
  SEC_AGOSTO_2015: {
    id: 'sec-volatilidad-24-agosto-2015',
    short: 'SEC',
    title: 'Equity Market Volatility on August 24, 2015',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/files/marketstructure/research/equity_market_volatility.pdf',
    published: '2015-12',
    accessed: '2026-12-07',
    note: 'Research note by SEC staff.',
  },
  NYSE_STOPS_2015: {
    id: 'nyse-ordenes-stop-2015',
    short: 'NYSE',
    title: 'Client notice on the removal of stop and GTC orders',
    publisher: 'New York Stock Exchange',
    url: 'https://www.nyse.com/publicdocs/NYSE_Client_Notice_Removal_of_Stop_and_GTC_orders_112015.pdf',
    published: '2015-11-16',
    accessed: '2026-12-07',
    note: 'Descriptive title. The notice announced the change from February 26, 2016, subject to a filing with the SEC, and gives no reason.',
  },
  COINDESK_3COMMAS: {
    id: 'coindesk-3commas-2022',
    short: 'CoinDesk',
    title: 'Leak of an alleged database of 3Commas API keys',
    publisher: 'CoinDesk',
    url: 'https://www.coindesk.com/tech/2022/12/28/anonymous-twitter-user-leaks-alleged-3commas-api-database',
    published: '2022-12-28',
    accessed: '2026-12-07',
    note: 'Descriptive title; story updated on December 29, 2022. Press source: there is no regulator’s report among the sources, so the figures are approximate.',
  },
  COINTELEGRAPH_3COMMAS: {
    id: 'cointelegraph-3commas-2022',
    short: 'Cointelegraph',
    title: 'The 3Commas CEO confirms the API key leak',
    publisher: 'Cointelegraph',
    url: 'https://cointelegraph.com/news/3commas-ceo-confirms-api-key-leak-following-warning-from-cz',
    published: '2022-12-28',
    accessed: '2026-12-07',
    note: 'Descriptive title. Press source: there is no regulator’s report among the sources, so the figures are approximate.',
  },
  FTI_2025: {
    id: 'fti-caida-cripto-octubre-2025',
    short: 'FTI Consulting',
    title: 'The Crypto Crash of October 2025',
    publisher: 'FTI Consulting',
    url: 'https://www.fticonsulting.com/insights/articles/crypto-crash-october-2025-leverage-met-liquidity',
    published: '2025-12-24',
    accessed: '2026-12-07',
    note: 'Secondary source: a consulting firm’s analysis. There is no regulator’s report among the sources, so the figures are approximate.',
  },
  THE_BLOCK_2025: {
    id: 'the-block-compensacion-binance-2025',
    short: 'The Block',
    title: 'Binance compensates its users after the October 10 crash',
    publisher: 'The Block',
    url: 'https://www.theblock.co/news/markets/2025-10-12-binance-pays-283-million-in-compensation-following-fridays-depegs-covering-user-losses-374295',
    published: '2025-10-12',
    accessed: '2026-12-07',
    note: 'Descriptive title. Press source: there is no regulator’s report among the sources, so the figures are approximate.',
  },
  CFTC_8854: {
    id: 'cftc-comunicado-8854-24',
    short: 'CFTC',
    title: 'Press Release 8854-24',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8854-24',
    published: '2024-01-25',
    accessed: '2026-12-07',
    note: 'Announces the public advisory “AI Won’t Turn Trading Bots into Money Machines.”',
  },
  CFTC_AVISO: {
    id: 'cftc-aviso-bots-vigente',
    short: 'CFTC, advisory',
    title: 'SI Won’t Turn Trading Bots into Money Machines',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/SITradingBots.html',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Current version of the January 2024 advisory, which changed “AI” to “SI” (superintelligence) in the title. The page shows no date; the date is the day it was read. Cited only for how Mirror Trading International worked.',
  },
  CFTC_MTI_2022: {
    id: 'cftc-comunicado-8549-22',
    short: 'CFTC',
    title: 'Press Release 8549-22',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8549-22',
    published: '2022-06-30',
    accessed: '2026-12-07',
    note: 'Charges against Cornelius Johannes Steynberg and Mirror Trading International.',
  },
  CFTC_MTI_2023: {
    id: 'cftc-comunicado-8696-23',
    short: 'CFTC',
    title: 'Press Release 8696-23',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8696-23',
    published: '2023-04-27',
    accessed: '2026-12-07',
    note: 'April 24, 2023 order of a federal court in the Western District of Texas against Steynberg.',
  },
  FINRA_IA_FRAUDE: {
    id: 'finra-alerta-ia-y-fraude-2024',
    short: 'FINRA, SEC and NASAA',
    title: 'Artificial Intelligence (AI) and Investment Fraud',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/investors/insights/artificial-intelligence-and-investment-fraud',
    published: '2024-01-25',
    accessed: '2026-12-07',
    note: 'Joint alert from the SEC’s investor education office, NASAA and FINRA; copy published by FINRA.',
  },
  SEC_IA_2024: {
    id: 'sec-comunicado-2024-36',
    short: 'SEC',
    title: 'Press Release 2024-36',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/press-releases/2024-36',
    published: '2024-03-18',
    accessed: '2026-12-07',
    note: 'Settlements with Delphia (USA) Inc. and Global Predictions Inc. over false statements about their use of artificial intelligence.',
  },
  CFR_15C3_5: {
    id: 'cfr-regla-15c3-5',
    short: 'Rule 15c3-5',
    title: '17 CFR 240.15c3-5',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/cfr/text/17/240.15c3-5',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Current text of the SEC’s market access rule; the date is the day it was read.',
  },
  IRS_RETENCION: {
    id: 'irs-retencion-no-residentes',
    short: 'IRS, withholding',
    title: 'NRA withholding',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/nra-withholding',
    published: '2026-03-14',
    accessed: '2026-12-07',
    note: 'Date the page was last reviewed.',
  },
  IRS_TRATADOS: SHARED_SOURCES_EN.IRS_TRATADOS_DE_RENTA,
  FINRA_26_10: SHARED_SOURCES_EN.FINRA_AVISO_26_10,
  OBSERVADOR_SUGEVAL_IA:
    SHARED_SOURCES_EN.EL_OBSERVADOR_SUPERVISION_IA_2026_06_15,
  SUGEVAL_ALERTAS: SHARED_SOURCES_EN.SUGEVAL_ALERTAS_AL_INVERSIONISTA,
  SUGEVAL_FOREX_2018: SHARED_SOURCES_EN.SUGEVAL_ADVERTENCIA_FOREX_2018,
  CRIPTONOTICIAS_BCCR_2017: {
    id: 'criptonoticias-bccr-2017',
    short: 'CriptoNoticias',
    title:
      'El Banco Central de Costa Rica aclara que quienes usan criptomonedas actúan bajo su propio riesgo',
    publisher: 'CriptoNoticias',
    url: 'https://www.criptonoticias.com/banca-seguros/banco-central-costa-rica-aclara-usuarios-negocios-criptomonedas-actuan-bajo-propio-riesgo/',
    published: '2017-10-10',
    accessed: '2026-12-07',
    note: 'Descriptive title, in Spanish. Secondary source: the BCCR’s original statement could not be opened.',
  },
  LEY_10961_CONSORTIUM: SHARED_SOURCES_EN.CONSORTIUM_LEY_10961,
  LEY_10961_LEXLATIN: SHARED_SOURCES_EN.LEXLATIN_LEY_10961,
  FINANCIERO_APPS: SHARED_SOURCES_EN.EL_FINANCIERO_APPS_PARA_INVERTIR_2026_07,
  BCCR_IMCE_2026_10: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  SEMANARIO_ICE_2024: {
    id: 'semanario-universidad-racionamiento-2024',
    short: 'Semanario Universidad',
    title: 'ICE anuncia racionamientos de electricidad',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/ice-anuncia-racionamientos-de-electricidad-por-descenso-critico-en-caudales-de-hidroelectricas-e-incumplimiento-de-plantas-termicas-alquiladas/',
    published: '2024-05-07',
    accessed: '2026-12-07',
    note: 'Shortened title. Secondary source.',
  },
  TIMEANDDATE_SAN_JOSE: {
    id: 'timeanddate-san-jose',
    short: 'timeanddate.com',
    title: 'Time Zone in San Jose, Costa Rica',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/zone/costa-rica/san-jose',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page: UTC−6, with no clock change in 2026 or in the 2020–2029 list.',
  },
  TIMEANDDATE_NUEVA_YORK: SHARED_SOURCES_EN.TIMEANDDATE_NUEVA_YORK_2026,
  NYSE_HORARIO: SHARED_SOURCES_EN.NYSE_HORARIO_2026,
  IBKR_PAISES: SHARED_SOURCES_EN.IBKR_PAISES,
  IBKR_MINIMOS: SHARED_SOURCES_EN.IBKR_MINIMOS,
  IBKR_COMISIONES: SHARED_SOURCES_EN.IBKR_COMISIONES_ACCIONES,
  IBKR_API_REQUISITOS: {
    id: 'ibkr-api-requisitos',
    short: 'IBKR, API',
    title: 'TWS API, Requirements',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/requirements',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_REAUTENTICACION: {
    id: 'ibkr-api-reautenticacion',
    short: 'IBKR, API',
    title: 'TWS API, Daily & Weekly Reauthentication',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/tws-settings/daily-weekly-reauthentication',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_2FA: {
    id: 'ibkr-api-dos-factores',
    short: 'IBKR, API',
    title: 'TWS API, Supported Two Factor Authentication',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/supported-two-factor-authentication-2-fa',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_RITMO: {
    id: 'ibkr-api-limites-de-ritmo',
    short: 'IBKR, API',
    title: 'TWS API, Pacing Limitations',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/pacing-limitations',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_LIMITACIONES: {
    id: 'ibkr-api-limitaciones',
    short: 'IBKR, API',
    title: 'TWS API Limitations',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/tws-api-limitations',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_PRECAUCIONES: {
    id: 'ibkr-api-precauciones',
    short: 'IBKR, API',
    title: 'TWS API, Order Precautions',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/tws-settings/order-precautions',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_API_ID: {
    id: 'ibkr-api-id-de-orden',
    short: 'IBKR, API',
    title: 'TWS API, Order ID',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/quick-start/order-id',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_WEB_API: {
    id: 'ibkr-web-api',
    short: 'IBKR, Web API',
    title: 'Web API documentation',
    publisher: 'Interactive Brokers (IBKR Campus)',
    url: 'https://www.interactivebrokers.com/campus/ibkr-api-page/webapi-doc/',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  IBKR_DATOS: {
    id: 'ibkr-precios-de-datos',
    short: 'IBKR, data',
    title: 'Market Data Pricing',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/market-data-pricing.php',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'List prices read that day.',
  },
  ALPACA_ORDENES: {
    id: 'alpaca-ordenes',
    short: 'Alpaca',
    title: 'Orders at Alpaca',
    publisher: 'Alpaca',
    url: 'https://docs.alpaca.markets/docs/orders-at-alpaca',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  ALPACA_PAPEL: {
    id: 'alpaca-operar-en-papel',
    short: 'Alpaca',
    title: 'Paper Trading',
    publisher: 'Alpaca',
    url: 'https://docs.alpaca.markets/docs/paper-trading',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  ALPACA_PAISES: {
    id: 'alpaca-paises',
    short: 'Alpaca',
    title: 'Countries Alpaca is available',
    publisher: 'Alpaca',
    url: 'https://alpaca.markets/support/countries-alpaca-is-available',
    published: '2026-02',
    accessed: '2026-12-07',
    note: 'The article names no countries and asks readers to write to support.',
  },
  TRADIER_2021: {
    id: 'tradier-apertura-75-paises-2021',
    short: 'Tradier',
    title:
      'Announcement on digital account opening for customers in 75 countries',
    publisher: 'Tradier',
    url: 'https://tradier.com/company/press/tradier-brokerage-announces-a-new-digital-onboarding-process-for-customers-of-75-countries-to-enhance-the-experience-for-the-global-active-trading-community-and-its-marketplace-of-platforms',
    published: '2021-07-06',
    accessed: '2026-12-07',
    note: 'Descriptive title. It does not name the countries.',
  },
  SCHWAB_API: {
    id: 'schwab-productos-api',
    short: 'Schwab',
    title: 'API Products',
    publisher: 'Charles Schwab',
    url: 'https://developer.schwab.com/products',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Undated page (© 2026). The individual API is for the client’s own account at Schwab; it does not mention international accounts.',
  },
  TRADESTATION_PAISES: {
    id: 'tradestation-paises',
    short: 'TradeStation',
    title: 'Countries',
    publisher: 'TradeStation',
    url: 'https://getstarted.tradestation.com/Subscription/Countries.aspx',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'List of countries for the address on the account application. It includes Afghanistan, for example, so it does not prove that the firm accepts residents of a country.',
  },
  SAXO_OPENAPI: {
    id: 'saxo-openapi',
    short: 'Saxo',
    title: 'OpenAPI, Learn',
    publisher: 'Saxo Bank',
    url: 'https://www.developer.saxo/openapi/learn',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  KRAKEN_PAISES: {
    id: 'kraken-jurisdicciones',
    short: 'Kraken',
    title: 'Where is Kraken licensed or regulated?',
    publisher: 'Kraken',
    url: 'https://support.kraken.com/articles/where-is-kraken-licensed-or-regulated',
    published: '2026-12-01',
    accessed: '2026-12-07',
    note: 'List of 14 prohibited jurisdictions, without Costa Rica.',
  },
  KRAKEN_LLAVES: {
    id: 'kraken-llave-de-api',
    short: 'Kraken',
    title: 'How to create an API key',
    publisher: 'Kraken',
    url: 'https://support.kraken.com/articles/360000919966-how-to-create-an-api-key',
    published: '2026-10-29',
    accessed: '2026-12-07',
  },
  KRAKEN_CANCELAR: {
    id: 'kraken-cancelar-todo-despues',
    short: 'Kraken',
    title: 'Cancel All Orders After',
    publisher: 'Kraken',
    url: 'https://docs.kraken.com/api/docs/rest-api/cancel-all-orders-after',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  KRAKEN_FEES: SHARED_SOURCES_EN.KRAKEN_COMISIONES,
  BYBIT_PAISES: {
    id: 'bybit-paises-restringidos',
    short: 'Bybit',
    title: 'Service Restricted Countries',
    publisher: 'Bybit',
    url: 'https://www.bybit.com/en/help-center/article/Service-Restricted-Countries',
    published: '2026-10-16',
    accessed: '2026-12-07',
    note: 'Costa Rica is not on the list.',
  },
  OKX_PAISES: {
    id: 'okx-divulgacion-de-riesgos',
    short: 'OKX',
    title: 'Risk and Compliance Disclosure',
    publisher: 'OKX',
    url: 'https://www.okx.com/help/risk-compliance-disclosure',
    published: '2026-11-14',
    accessed: '2026-12-07',
    note: 'Costa Rica is not among the restricted locations.',
  },
  BINANCE_P2P: SHARED_SOURCES_EN.BINANCE_P2P_COLONES,
  BINANCE_PAISES: {
    id: 'binance-paises-prohibidos',
    short: 'Binance',
    title: 'List of Prohibited Countries',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/about-legal/list-of-prohibited-countries',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'On December 7, 2026 the page showed no list.',
  },
  BINANCE_FEES: SHARED_SOURCES_EN.BINANCE_COMISIONES,
  BINANCE_LLAVES: {
    id: 'binance-llaves-de-api',
    short: 'Binance',
    title: 'How to Create API Keys on Binance',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/support/faq/how-to-create-api-keys-on-binance-360002502072',
    published: '2026-11-06',
    accessed: '2026-12-07',
    note: 'Published on April 9, 2018 and updated on November 6, 2026.',
  },
  COINBASE_CREAR_ORDEN: {
    id: 'coinbase-crear-orden',
    short: 'Coinbase',
    title: 'Advanced Trade API, Create Order',
    publisher: 'Coinbase',
    url: 'https://docs.cdp.coinbase.com/api-reference/advanced-trade-api/rest-api/orders/create-order',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  COINBASE_IDENTIDAD: {
    id: 'coinbase-verificacion-de-identidad',
    short: 'Coinbase',
    title: 'Verify your identity on Coinbase',
    publisher: 'Coinbase',
    url: 'https://help.coinbase.com/en/coinbase/getting-started/getting-started-with-coinbase/id-doc-verification',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'The document table includes Costa Rica, but the page states that it does not show where the services are offered.',
  },
  COINBASE_ADVANCED: {
    id: 'coinbase-advanced-trade',
    short: 'Coinbase',
    title: 'Advanced Trade APIs overview',
    publisher: 'Coinbase',
    url: 'https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  TRADINGVIEW_WEBHOOKS: {
    id: 'tradingview-webhooks',
    short: 'TradingView',
    title: 'About webhooks',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/support/solutions/43000529348-about-webhooks/',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Undated page (© 2026).',
  },
  TRADINGVIEW_PRECIOS: SHARED_SOURCES_EN.TRADINGVIEW_PRECIOS,
  DIGITALOCEAN: {
    id: 'digitalocean-precios-droplets',
    short: 'DigitalOcean',
    title: 'Droplet pricing',
    publisher: 'DigitalOcean',
    url: 'https://www.digitalocean.com/pricing/droplets',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'List prices read that day.',
  },
  MQL5_VPS: {
    id: 'mql5-hospedaje-virtual',
    short: 'MQL5',
    title: 'Virtual Hosting',
    publisher: 'MetaQuotes (MQL5)',
    url: 'https://www.mql5.com/en/vps',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'List prices read that day. The latency and uptime are the seller’s claims.',
  },
  QUANTCONNECT: SHARED_SOURCES_EN.QUANTCONNECT_PRECIOS,
  METAQUOTES: {
    id: 'metaquotes-trading-automatico',
    short: 'MetaQuotes',
    title: 'Automated trading',
    publisher: 'MetaQuotes',
    url: 'https://www.metatrader5.com/en/automated-trading',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Undated page; the date is the day it was read.',
  },
  XTB_PAISES: SHARED_SOURCES_EN.XTB_PAISES,
  XTB_WARNING: SHARED_SOURCES_EN.XTB_AVISO,
  IG_CHARGES: SHARED_SOURCES_EN.IG_CARGOS_REINO_UNIDO,
  CMC_WARNING: SHARED_SOURCES_EN.CMC_MARKETS_AVISO_REINO_UNIDO,
  SAXO_WARNING: SHARED_SOURCES_EN.SAXO_AVISO_REINO_UNIDO,
} satisfies Record<string, Source>

export const TERMS = {
  BOT: {
    id: 'bot-de-trading',
    term: 'Trading bot',
    definition:
      'A program that reads prices, applies rules written in advance and sends orders to a broker or a platform without a person approving each one.',
  },
  API: {
    id: 'api',
    term: 'API',
    definition:
      'An entry point that a broker or a platform opens to programs: through it a bot reads prices and sends orders without using the screen. Short for application programming interface.',
  },
  LLAVE_API: {
    id: 'llave-de-api',
    term: 'API key',
    definition:
      'A code that a platform issues so that a program can get into an account with the permissions assigned to it, such as viewing, trading or withdrawing.',
  },
  CONCILIACION: {
    id: 'conciliacion',
    term: 'Reconciliation',
    definition:
      'Comparing the orders and positions the bot thinks it has with the ones the broker records, and correcting its own record before sending anything new.',
  },
  WEBHOOK: {
    id: 'webhook',
    term: 'Webhook',
    definition:
      'An automatic notice that a platform sends to a server’s address when something happens, for example when a price alert is triggered.',
  },
  EXPERT_ADVISOR: {
    id: 'expert-advisor',
    term: 'Expert Advisor',
    definition:
      'The name MetaTrader gives to a trading robot written in its language, MQL5.',
  },
  CONTROLES_PREVIOS: {
    id: 'controles-previos',
    term: 'Pre-trade controls',
    definition:
      'Automatic checks on each order before it is sent: size, a reasonable price, maximum position, the day’s loss and the number of orders.',
  },
  COLLAR: {
    id: 'collar-de-precios',
    term: 'Price collar',
    definition:
      'A band around the last price outside which a system rejects or cancels an order, so as not to buy or sell at an absurd price.',
  },
  INTERRUPTOR: {
    id: 'interruptor-de-emergencia',
    term: 'Kill switch',
    definition:
      'A mechanism that cancels all of a bot’s pending orders, closes its positions if needed and leaves it switched off until a person turns it back on.',
  },
  LATIDO: {
    id: 'latido',
    term: 'Heartbeat',
    definition:
      'A periodic signal a bot sends to show that it is still running. If it stops arriving, an alert goes off or the platform cancels the orders.',
  },
  LISTA_IP: {
    id: 'lista-de-ip-permitidas',
    term: 'IP allowlist',
    definition:
      'A restriction that makes an API key work only from the internet addresses on the list, such as that of the server where the bot runs.',
  },
  DOS_FACTORES: {
    id: 'autenticacion-de-dos-factores',
    term: 'Two-factor authentication',
    definition:
      'A login that asks, besides the password, for a second proof, such as a code generated on the phone. Also called 2FA.',
  },
  CAIDA_RELAMPAGO: {
    id: 'caida-relampago',
    term: 'Flash crash',
    definition:
      'A fall of several percentage points in a few minutes, followed by an almost equally fast recovery.',
  },
  PAUSA: {
    id: 'pausa-de-negociacion',
    term: 'Trading pause',
    definition:
      'A brief halt that the exchange applies to a security whose price moves out of a band in a short time. In the United States, the mechanism is called Limit Up-Limit Down.',
  },
  PONZI: {
    id: 'esquema-ponzi',
    term: 'Ponzi scheme',
    definition:
      'A fraud that pays supposed profits to the first participants with the money of those who come in later, with no real investment producing them.',
  },
  OPERAR_EN_PAPEL: SHARED_TERMS_EN.OPERAR_EN_PAPEL,
  PUESTO_DE_BOLSA: SHARED_TERMS_EN.PUESTO_DE_BOLSA,
  CFD: SHARED_TERMS_EN.CFD,
  ORDEN_A_MERCADO: SHARED_TERMS_EN.ORDEN_A_MERCADO,
  ORDEN_LIMITE: SHARED_TERMS_EN.ORDEN_LIMITE,
  ORDEN_STOP: SHARED_TERMS_EN.ORDEN_STOP,
  ORDEN_STOP_LIMITE: SHARED_TERMS_EN.ORDEN_STOP_LIMITE,
  DESLIZAMIENTO: SHARED_TERMS_EN.DESLIZAMIENTO,
  APALANCAMIENTO: SHARED_TERMS_EN.APALANCAMIENTO,
  LIQUIDACION_FORZOSA: SHARED_TERMS_EN.LIQUIDACION_FORZOSA,
  STABLECOIN: SHARED_TERMS_EN.STABLECOIN,
  W_8BEN: SHARED_TERMS_EN.W_8BEN,
  PSAV: SHARED_TERMS_EN.PSAV,
} satisfies Record<string, GlossaryTerm>

/**
 * The six parts in English. `english` holds the Spanish name here, shown as
 * "In Spanish", the way the Spanish edition shows the English one.
 */
export const BOT_PARTS: BotPart[] = [
  {
    id: 'datos',
    name: 'Market data',
    english: 'Datos de mercado',
    does: 'Receives prices and volumes from the broker or a provider and passes them to the signal. If the data arrives late or incomplete, everything else decides on a market that has already changed.',
    fails:
      'As of December 7, 2026, Interactive Brokers’ free real-time quotes for U.S. stocks came from Cboe One and IEX: they are not consolidated, so they do not show the best price across the whole market. Alpaca’s paper account receives only IEX data.',
    limits:
      'Knowing where the prices you pay for come from, comparing the time of the last price with the clock and not trading if the data has gone stale.',
    sources: [SOURCES.IBKR_DATOS, SOURCES.ALPACA_PAPEL],
  },
  {
    id: 'senal',
    name: 'Signal',
    english: 'Señal',
    does: 'Applies the written rules to the data and decides to buy, sell or wait. It can be your own code or an alert from a charting platform that arrives by webhook.',
    fails:
      'The rule may have worked only on past data. If it arrives as a TradingView alert, the delivery is cancelled when the server receiving it takes more than three seconds to respond, and sometimes the delivery fails; the failure is recorded in the alert log.',
    limits:
      'Testing the rule on data that was not used to design it, answering each alert at once and doing the work afterwards, and checking that each alert was executed only once.',
    sources: [SOURCES.TRADINGVIEW_WEBHOOKS],
  },
  {
    id: 'riesgo',
    name: 'Risk manager',
    english: 'Gestor de riesgo',
    does: 'Checks each order before it is sent against limits set in advance: size, price, maximum position, the day’s loss and the number of orders per minute.',
    fails:
      'It is missing, or someone switches it off. The Interactive Brokers platform lets API users turn off its order precaution warnings. At Knight Capital, the SEC found that the controls could not block orders that exceeded the firm’s capital limits.',
    limits:
      'Writing the limits separately from the strategy, so that the signal cannot get around them, and testing them with an error caused on purpose before trading with real money.',
    sources: [SOURCES.IBKR_API_PRECAUCIONES, SOURCES.SEC_KNIGHT_2013],
  },
  {
    id: 'ejecucion',
    name: 'Order execution',
    english: 'Ejecución de órdenes',
    does: 'Turns the decision into an order of the right type, sends it through the API with its own identifier and follows its status until it is filled or cancelled.',
    fails:
      'A reconnection can resend an order that had already gone through. Brokers limit the pace: with the 100 market data lines it comes with by default, Interactive Brokers’ TWS API accepts 50 requests per second and, if the option to reject those beyond that is switched on, it cuts the session after three violations; its Web API accepts 10 per second per user.',
    limits:
      'Its own identifier for each order: at Coinbase, if one is repeated, the platform returns the order that already exists instead of creating another. After each reconnection, asking the broker for the open orders and the fills before sending anything new.',
    sources: [
      SOURCES.IBKR_API_RITMO,
      SOURCES.IBKR_WEB_API,
      SOURCES.COINBASE_CREAR_ORDEN,
    ],
  },
  {
    id: 'vigilancia',
    name: 'Monitoring and logging',
    english: 'Monitoreo y registros',
    does: 'Records each order, fill and error, with the reason for each decision, and alerts a person when something is out of the ordinary.',
    fails:
      'Alerts that nobody reads. On August 1, 2012, before the open, an internal Knight Capital system sent 97 automated emails that mentioned the fault; they were not designed as alerts and the staff did not usually read them. Its risk monitor depended on someone watching it and did not show the limits.',
    limits:
      'An alert that reaches your phone, and a heartbeat: if the bot stops reporting in, the missing signal is the alert. The European rules for investment firms require real-time alerts within five seconds of the event.',
    sources: [SOURCES.SEC_KNIGHT_2013, SOURCES.RTS_6],
  },
  {
    id: 'interruptor',
    name: 'Kill switch',
    english: 'Interruptor de emergencia',
    does: 'Cancels all pending orders, closes the position if needed and leaves the bot switched off until a person turns it back on.',
    fails:
      'It does not exist, or nobody knows how to use it. Knight Capital had no procedure for incidents: while its staff searched for the fault live, they removed the new code from the seven servers that were working correctly, and that made the problem worse.',
    limits:
      'A written, rehearsed procedure, and a switch on the platform’s side: at Kraken, if the bot does not renew a countdown, the platform cancels all its open orders. Kraken suggests renewing it every 15 to 30 seconds with a 60-second timeout.',
    sources: [SOURCES.SEC_KNIGHT_2013, SOURCES.KRAKEN_CANCELAR],
  },
]

export const HOSTING_COLUMNS: CompareColumn[] = [
  { id: 'donde', label: 'Where it runs' },
  { id: 'incluye', label: 'What it includes' },
  { id: 'costo', label: 'Cost per month' },
  { id: 'pendiente', label: 'What is left up to you' },
]

export const HOSTING_ROWS: CompareRow[] = [
  {
    id: 'papel',
    label: 'Paper practice',
    cells: {
      donde: 'Your computer.',
      incluye:
        'A paper account, such as Alpaca’s: free, with just an email and IEX data.',
      costo: '$0',
      pendiente:
        'That the computer, the power and the internet hold up while the bot runs.',
    },
  },
  {
    id: 'nube',
    label: 'Cloud server',
    cells: {
      donde: 'A small server, for example in New York.',
      incluye:
        'A $6 server with 1 GiB of memory, Interactive Brokers’ $10 data bundle (free with $30 in commissions in the month) and webhook alerts from TradingView Essential, at $12.95 with annual billing.',
      costo: 'About $29',
      pendiente:
        'Backups (20% or 30% on top of the server price), Interactive Brokers’ weekly authentication, which sometimes forces a manual login, and the security of a server that stores your keys.',
    },
  },
  {
    id: 'metatrader',
    label: 'MetaTrader server',
    cells: {
      donde: 'An MQL5 virtual server.',
      incluye: 'The robot (Expert Advisor) running next to the broker account.',
      costo: '$10 to $15, depending on the term',
      pendiente:
        'The free 24-hour trial rolls over to a paid plan on its own. The 0 to 5 millisecond latency and the 99.99% uptime are the seller’s claims.',
    },
  },
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      donde: 'QuantConnect’s servers.',
      incluye:
        'The recommended setup of the Quant Researcher plan, with live trading and up to 20 notifications per hour.',
      costo: 'About $70 with annual billing ($844 a year)',
      pendiente:
        'The account at a connected broker. The free plan does not trade live.',
    },
  },
]

export const HOSTING_SOURCES: Source[] = [
  SOURCES.ALPACA_PAPEL,
  SOURCES.DIGITALOCEAN,
  SOURCES.IBKR_DATOS,
  SOURCES.TRADINGVIEW_PRECIOS,
  SOURCES.MQL5_VPS,
  SOURCES.QUANTCONNECT,
]

export const PLATFORM_COLUMNS: CompareColumn[] = [
  { id: 'negocia', label: 'What it trades' },
  { id: 'api', label: 'API' },
  { id: 'papel', label: 'Practice' },
  { id: 'residentes', label: 'Costa Rican residents' },
  { id: 'costos', label: 'Costs' },
]

export const PLATFORM_ROWS: CompareRow[] = [
  {
    id: 'ibkr',
    label: 'Interactive Brokers',
    cells: {
      negocia: 'Stocks, ETFs and options, among others.',
      api: 'TWS API (with the TWS platform or IB Gateway open) and Web API. Requires an open, funded IBKR Pro account.',
      papel:
        'Paper account tied to the real one: it opens after the account is approved and funded.',
      residentes:
        'Yes. As of December 6, 2026, its country list included Costa Rica.',
      costos:
        'As of December 6, 2026, a $0 opening minimum and a fixed plan of $0.005 per share, with a $1 minimum per order. Data bundle of $10 a month, free with $30 in commissions.',
    },
  },
  {
    id: 'alpaca',
    label: 'Alpaca',
    cells: {
      negocia: 'U.S. stocks.',
      api: 'Trading API, with separate keys and address for the paper account.',
      papel:
        'Paper-only account, free, with an email and from any country: $100,000 in play money and IEX data.',
      residentes:
        'Real account: not confirmed. Its country article, from February 2026, names none and asks readers to write to support.',
      costos: 'Paper: $0. The costs of the real account were not reviewed.',
    },
  },
  {
    id: 'otros-brokeres',
    label: 'Four other brokers',
    cells: {
      negocia:
        'Tradier, Schwab, TradeStation and Saxo: stocks and other securities.',
      api: 'Their own APIs. Schwab’s is for the client’s own account, and Saxo’s is for Saxo clients.',
      papel: 'Saxo has a simulation environment; the others were not reviewed.',
      residentes:
        'Could not be confirmed on their pages as of December 7, 2026. TradeStation’s country list is a list of addresses, not of requirements.',
      costos: 'Not reviewed.',
    },
  },
  {
    id: 'kraken',
    label: 'Kraken',
    cells: {
      negocia: 'Crypto assets.',
      api: 'API with keys that have separate permissions, including WebSocket access.',
      papel: 'Not reviewed.',
      residentes:
        'Yes, by exclusion: Costa Rica is not on its list of 14 prohibited jurisdictions, updated on December 1, 2026.',
      costos:
        'Kraken Pro, entry tier: 0.40% to 0.80% per trade (December 6, 2026).',
    },
  },
  {
    id: 'bybit-okx',
    label: 'Bybit and OKX',
    cells: {
      negocia: 'Crypto assets.',
      api: 'They have APIs; their documentation was not reviewed.',
      papel: 'Not reviewed.',
      residentes:
        'Yes, by exclusion: Costa Rica does not appear on Bybit’s list (October 16, 2026) or on OKX’s (November 14, 2026).',
      costos: 'Not reviewed.',
    },
  },
  {
    id: 'binance',
    label: 'Binance',
    cells: {
      negocia: 'Crypto assets, with a P2P market in colones.',
      api: 'API with its own keys. Without an IP restriction, a key generated by Binance can only read.',
      papel: 'Not reviewed.',
      residentes:
        'Yes, in practice: on December 6, 2026 it had a P2P market for USDT in colones. On December 7, its prohibited countries page showed no list.',
      costos:
        'As of December 6, 2026, 0.10% per spot trade and, on P2P, sell ads between ₡447.50 and ₡471.00 per USDT.',
    },
  },
  {
    id: 'coinbase',
    label: 'Coinbase',
    cells: {
      negocia: 'Crypto assets.',
      api: 'Advanced Trade API.',
      papel: 'Has a test environment (sandbox).',
      residentes:
        'Could not be confirmed: its identity document table includes Costa Rica, but the same page states that the table does not say where it offers its services.',
      costos: 'Not reviewed.',
    },
  },
  {
    id: 'tradingview',
    label: 'TradingView',
    cells: {
      negocia: 'Charts and alerts.',
      api: 'Webhooks: it notifies a server of yours, which is the one that sends the order. Requires two-factor authentication and uses only ports 80 and 443.',
      papel: 'Not reviewed.',
      residentes:
        'Not reviewed. A webhook does not move money: you need the server and the account at a broker.',
      costos:
        'Webhooks from the Essential plan up, $12.95 a month with annual billing. The free plan has 3 alerts and no webhooks.',
    },
  },
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      negocia: 'Whatever the connected broker or platform trades.',
      api: 'You write, test and trade live. It connects to Interactive Brokers, Alpaca, Tradier, Kraken and Binance, among others.',
      papel: 'Not reviewed.',
      residentes:
        'Depends on the broker. QuantConnect listing a broker does not mean that broker accepts Costa Rican residents.',
      costos:
        'The free plan does not trade live. Recommended Quant Researcher setup: $844 a year.',
    },
  },
  {
    id: 'metatrader',
    label: 'MetaTrader 5',
    cells: {
      negocia: 'Whatever the broker offers, such as currencies or CFDs.',
      api: 'Robots (Expert Advisors) in MQL5: your own, bought or rented.',
      papel: 'The broker’s demo accounts.',
      residentes:
        'Depends on the broker: MetaQuotes sells the software and does not provide investment services. As of December 6, 2026, Costa Rica was not on the country list of XTB International, in effect since March 2026.',
      costos:
        'MQL5 virtual server: $10 to $15 a month. The CFD costs are set by the broker.',
    },
  },
]

export const PLATFORM_SOURCES: SourceGroup[] = [
  {
    id: 'ibkr',
    label: 'Interactive Brokers',
    sources: [
      SOURCES.IBKR_PAISES,
      SOURCES.IBKR_MINIMOS,
      SOURCES.IBKR_API_REQUISITOS,
      SOURCES.IBKR_API_LIMITACIONES,
      SOURCES.IBKR_COMISIONES,
      SOURCES.IBKR_DATOS,
    ],
  },
  {
    id: 'alpaca',
    label: 'Alpaca',
    sources: [SOURCES.ALPACA_PAPEL, SOURCES.ALPACA_PAISES],
  },
  {
    id: 'otros-brokeres',
    label: 'Tradier, Schwab, TradeStation and Saxo',
    sources: [
      SOURCES.TRADIER_2021,
      SOURCES.SCHWAB_API,
      SOURCES.TRADESTATION_PAISES,
      SOURCES.SAXO_OPENAPI,
    ],
  },
  {
    id: 'kraken',
    label: 'Kraken',
    sources: [
      SOURCES.KRAKEN_PAISES,
      SOURCES.KRAKEN_LLAVES,
      SOURCES.KRAKEN_FEES,
    ],
  },
  {
    id: 'bybit-okx',
    label: 'Bybit and OKX',
    sources: [SOURCES.BYBIT_PAISES, SOURCES.OKX_PAISES],
  },
  {
    id: 'binance',
    label: 'Binance',
    sources: [
      SOURCES.BINANCE_P2P,
      SOURCES.BINANCE_PAISES,
      SOURCES.BINANCE_LLAVES,
      SOURCES.BINANCE_FEES,
    ],
  },
  {
    id: 'coinbase',
    label: 'Coinbase',
    sources: [SOURCES.COINBASE_IDENTIDAD, SOURCES.COINBASE_ADVANCED],
  },
  {
    id: 'tradingview',
    label: 'TradingView',
    sources: [SOURCES.TRADINGVIEW_WEBHOOKS, SOURCES.TRADINGVIEW_PRECIOS],
  },
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    sources: [SOURCES.QUANTCONNECT],
  },
  {
    id: 'metatrader',
    label: 'MetaTrader 5',
    sources: [SOURCES.METAQUOTES, SOURCES.MQL5_VPS, SOURCES.XTB_PAISES],
  },
]

export const RUNAWAY_CONTROLS: ToggleOption<ControlId>[] = [
  {
    id: 'posicion',
    label: 'Maximum position of 20 shares',
    hint: 'Blocks any buy beyond the plan.',
  },
  {
    id: 'ritmo',
    label: 'Cap of 2 orders per minute',
    hint: 'If the bot tries a third, it shuts down until a person checks it.',
  },
  {
    id: 'perdida',
    label: 'Maximum daily loss of $200',
    hint: 'When the loss gets there, the bot sells what it holds and shuts down.',
  },
  {
    id: 'interruptor',
    label: 'Kill switch',
    hint: 'An alert tells you when the position goes past the plan, and you throw the switch a few minutes later.',
  },
]

export const REACTION_FIELDS: SliderDefinition<'reaccion'>[] = [
  {
    id: 'reaccion',
    label: 'Minutes until you throw the kill switch',
    min: 1,
    max: 30,
    step: 1,
    initial: 10,
    format: 'number',
  },
]

export const RUNAWAY_SERIES: ChartSeries[] = [
  {
    key: 'plan',
    label: 'Plan without the bug',
    color: 'muted',
    dashed: true,
  },
  { key: 'none', label: 'Bug with no controls', color: 'bear' },
  { key: 'chosen', label: 'Bug with the chosen controls', color: 'signal' },
]

export const RUNAWAY_CHART_LABEL =
  'Account value minute by minute over one hour: the plan without the bug, the bug with no controls and the bug with the chosen controls.'

export const STOP_REASON_TEXT: Record<StopReason, string> = {
  ritmo: 'the cap on orders per minute',
  perdida: 'the maximum daily loss',
  interruptor: 'the kill switch',
}

export const KEY_OPTIONS: ToggleOption<KeyOptionId>[] = [
  {
    id: 'leer',
    label: 'View balances and orders',
    hint: 'The bot sees the account.',
  },
  {
    id: 'operar',
    label: 'Create and cancel orders',
    hint: 'The permission the bot uses to trade.',
  },
  {
    id: 'retirar',
    label: 'Withdraw funds',
    hint: 'Take money or crypto assets out of the platform.',
  },
  {
    id: 'transferir',
    label: 'Transfer to other accounts',
    hint: 'Move a balance to another account within the platform.',
  },
  {
    id: 'ip',
    label: 'Only from your server’s IP',
    hint: 'The key does not work from any other address.',
  },
  {
    id: 'vence',
    label: 'Expiry date',
    hint: 'The key stops working on its own on that date.',
  },
]

export const KEY_REACH: Record<KeyReach, ReachText> = {
  completo: { label: 'Yes', hint: 'Trades and sees its orders' },
  'a-ciegas': {
    label: 'Blind',
    hint: 'Trades without seeing balances or orders',
  },
  ninguno: { label: 'No', hint: 'Cannot trade' },
}

export const SEVERITY_STYLES: Record<KeySeverity, SeverityStyle> = {
  grave: { label: 'Severe', tone: 'bad' },
  alto: { label: 'High', tone: 'bad' },
  medio: { label: 'Medium', tone: 'accent' },
  bajo: { label: 'Low', tone: 'default' },
  ninguno: { label: 'None', tone: 'good' },
}

/** What someone holding the key could do, by permission. */
export const KEY_THREATS = {
  mover:
    'Take the money out to an address or an account of theirs, from any computer.',
  moverConIp:
    'Take the money out, but only if they also manage to get into the server with the allowed IP.',
  operar:
    'Trade against you from any computer, for example by buying at a high price a thinly traded coin that they themselves are selling.',
  operarConIp:
    'Trade against you, but only if they manage to get into your server.',
  leer: 'See your balances, your orders and your history.',
  nada: 'Nothing: the key has no permissions.',
}

/** Rules that Binance and Kraken state on their own pages. */
export const KEY_PLATFORM_NOTES = {
  binanceRetiro:
    'Binance would not accept this key: it requires an IP restriction to enable the withdrawal permission.',
  binanceLectura:
    'On Binance, since January 30, 2023, a key generated by the platform without an IP restriction can only read, so the bot could not trade.',
  krakenRetiro:
    'Kraken warns that a key for trading through a third party almost never needs the withdrawal permission.',
}

export const KEY_NO_NOTES =
  'None of the Binance and Kraken rules that this practice checks objects to this combination.'

export const KEY_SOURCES: Source[] = [
  SOURCES.KRAKEN_LLAVES,
  SOURCES.BINANCE_LLAVES,
  SOURCES.COINTELEGRAPH_3COMMAS,
]

export const GAP_SCENARIOS: ChoiceOption<GapScenarioId>[] = [
  { value: 'rebota', label: 'Drop that rebounds' },
  { value: 'sigue', label: 'Drop that keeps going' },
]

export const GAP_FIELDS: SliderDefinition<GapFieldId>[] = [
  {
    id: 'stop',
    label: 'Stop price',
    min: 88,
    max: 99,
    step: 0.5,
    initial: 95,
    format: 'dollars-cents',
  },
  {
    id: 'distancia',
    label: 'Limit below the stop',
    min: 0.1,
    max: 5,
    step: 0.1,
    initial: 0.5,
    format: 'dollars-cents',
  },
]

export const FLAG_CATEGORIES: FlagCategory[] = [
  {
    id: 'garantia',
    name: 'Guaranteed or fixed return',
    lesson:
      'The CFTC’s January 2024 advisory on bots flags high or guaranteed returns as a warning sign: no artificial intelligence can predict the future or sudden market changes.',
    sources: [SOURCES.CFTC_8854],
  },
  {
    id: 'retiro',
    name: 'Asks for a key with withdrawal permission',
    lesson:
      'A bot that trades does not need to withdraw. Kraken warns that a key for trading through a third party almost never needs that permission, and with it whoever holds the key can empty the account.',
    sources: [SOURCES.KRAKEN_LLAVES],
  },
  {
    id: 'custodia',
    name: 'You have to send the money to the seller',
    lesson:
      'With a legitimate service, the money stays in your own account and the bot only gets permission to trade. The joint alert from the SEC, NASAA and FINRA flags unsolicited requests to move money.',
    sources: [SOURCES.FINRA_IA_FRAUDE],
  },
  {
    id: 'caja-negra',
    name: 'A secret AI that never loses',
    lesson:
      'The joint alert from the SEC, NASAA and FINRA mentions platforms that promote AI systems that supposedly cannot lose. In March 2024, the SEC fined two advisers over false statements about their use of AI.',
    sources: [SOURCES.FINRA_IA_FRAUDE, SOURCES.SEC_IA_2024],
  },
  {
    id: 'referidos',
    name: 'Pays you to bring in others',
    lesson:
      'Mirror Trading International paid referral bonuses and promised at least 10% a month. It was a Ponzi scheme: it paid with the money of those who came in later and hardly traded.',
    sources: [SOURCES.CFTC_AVISO],
  },
  {
    id: 'pantalla',
    name: 'Balances that only the seller shows',
    lesson:
      'Mirror Trading International showed fake balances in MetaTrader demo accounts. A balance that grows on a screen the seller controls does not prove that the money exists.',
    sources: [SOURCES.CFTC_AVISO],
  },
  {
    id: 'presion',
    name: 'Pressure to decide now',
    lesson:
      'The joint alert from the SEC, NASAA and FINRA lists pressure to decide quickly among the fraud tactics: a deadline that runs out in hours leaves little time to find out who is behind the offer.',
    sources: [SOURCES.FINRA_IA_FRAUDE],
  },
  {
    id: 'sello',
    name: 'Uses a registration as a guarantee',
    lesson:
      'The registration with SUGEF that Ley 10961 requires is an anti-money-laundering control. It is not a licence, it does not check anyone’s solvency and it does not protect against losses.',
    sources: [SOURCES.LEY_10961_CONSORTIUM],
  },
  {
    id: 'ninguna',
    name: 'None of these signs',
    lesson:
      'The text does not promise returns or ask for your money or your keys. That does not make the strategy profitable: the limits, the key without withdrawal, paper practice and the commissions, which the CFTC asks you to add up before deciding, all still apply.',
    sources: [SOURCES.CFTC_8854],
  },
]

/** Invented ads for the drill, in the order they are shown. */
export const FLAG_ADS: FlagAd[] = [
  {
    id: 'tres-por-ciento',
    flag: 'garantia',
    alsoFits: [],
    text: '“Our forex bot returns 3% a day, guaranteed. You don’t have to do anything: the algorithm trades on its own 24 hours a day.”',
  },
  {
    id: 'todos-los-permisos',
    flag: 'retiro',
    alsoFits: [],
    text: '“Connect your Binance account in two minutes. So the bot can reinvest your profits, create an API key with every permission switched on, including withdrawals.”',
  },
  {
    id: 'sinpe-al-asesor',
    flag: 'custodia',
    alsoFits: [],
    text: '“Send your USDT to our adviser’s wallet or make a SINPE transfer to his personal number, and he will activate the bot within 24 hours.”',
  },
  {
    id: 'ia-secreta',
    flag: 'caja-negra',
    alsoFits: ['garantia'],
    text: '“Copy the trades of our own AI, trained on data nobody else has. We can’t explain how it decides, but it hasn’t had a single losing week.”',
  },
  {
    id: 'amigos',
    flag: 'referidos',
    alsoFits: [],
    text: '“For every friend who joins with at least $100, you get 10% of what they deposit, and 5% of what your friend’s friends deposit.”',
  },
  {
    id: 'saldo-en-vivo',
    flag: 'pantalla',
    alsoFits: ['custodia'],
    text: '“Watch your balance grow live on our MetaTrader platform. Every profit the bot makes shows up there the moment it happens.”',
  },
  {
    id: 'ultimos-cupos',
    flag: 'presion',
    alsoFits: [],
    text: '“Only 3 spots left for the bot at the launch price. The offer ends tonight at midnight: if you think it over too long, you lose your place.”',
  },
  {
    id: 'inscritos',
    flag: 'sello',
    alsoFits: ['garantia'],
    text: '“We are registered with SUGEF, so your investment is protected and backed by Costa Rican law.”',
  },
  {
    id: 'codigo-abierto',
    flag: 'ninguna',
    alsoFits: [],
    text: '“Open-source program that connects chart alerts to your own account at a broker. You install it on your server, keep your keys and set the limits. It promises no returns.”',
  },
]

export const KEY_POINTS: string[] = [
  'A bot is a chain: data, signal, risk manager, execution, monitoring and a kill switch. At Knight Capital, the failures were outside the signal: in the installation of the code, in the alerts and in the procedure for stopping it.',
  'As of December 7, 2026, a search found no puesto de bolsa with an API for clients. Among the stock brokers reviewed on December 6 and 7, only Interactive Brokers confirmed on its page that it accepts Costa Rican residents and opens its API to those accounts; in crypto, Kraken, Bybit and OKX admitted them by exclusion, which can change without notice.',
  'The limits come before the first real order: maximum position, order cap, maximum daily loss and kill switch. Each one stops a different failure, and in the simulator the broker’s credit check only stopped the bot when the cash ran out.',
  'A bot’s key carries only the permissions it uses, never withdrawal, with an IP restriction and an expiry date, and it is stored encrypted. A trade-only key can also be used against its owner if it leaks.',
  'In a flash crash, a stop-market order can sell far below its price and a stop-limit order may never sell. Offers that guarantee returns, ask for your money or pay for referrals repeat the pattern of Mirror Trading International.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'acceso',
    prompt:
      'You live in Costa Rica and want to connect a bot to a U.S. stock broker. What could be confirmed on the broker pages reviewed on December 6 and 7, 2026?',
    options: [
      {
        id: 'a',
        text: 'That Interactive Brokers accepts Costa Rican residents and that its API requires an open, funded IBKR Pro account.',
      },
      {
        id: 'b',
        text: 'That Alpaca opens real accounts for Costa Rican residents with just an email.',
      },
      {
        id: 'c',
        text: 'That Costa Rican puestos de bolsa offer an API to connect bots to the Bolsa Nacional de Valores.',
      },
      {
        id: 'd',
        text: 'That no U.S. broker accepts Costa Rican residents.',
      },
    ],
    answer: 'a',
    explanation:
      'Interactive Brokers included Costa Rica in its country list, and its API requires a funded IBKR Pro account; even the paper account hangs off that real account. Alpaca opens paper accounts to anyone with an email, but for the real account its article only said to write to support. A search on December 7 found no puesto de bolsa with an API for its clients.',
  },
  {
    id: 'control',
    prompt:
      'A bug makes your bot repeat the same buy every 10 seconds, because it does not record that it already bought. Which control stops it at the first repeat?',
    options: [
      { id: 'a', text: 'A maximum daily loss.' },
      { id: 'b', text: 'The broker’s credit check.' },
      { id: 'c', text: 'A maximum position equal to the one in the plan.' },
      { id: 'd', text: 'Checking the logs at the close of the session.' },
    ],
    answer: 'c',
    explanation:
      'The maximum position blocks the second buy because the position has already reached the plan. The maximum daily loss acts once the loss has already built up, the broker’s credit check only rejects orders when the money in the account runs out, and checking at the close comes hours late. At Knight Capital, a bug of that kind produced 4 million executions in about 45 minutes.',
  },
  {
    id: 'llave',
    prompt:
      'Which API key gives the bot what it needs and leaves the least to whoever steals it?',
    options: [
      {
        id: 'a',
        text: 'View, trade and withdraw, with no IP restriction, so that it works from anywhere.',
      },
      {
        id: 'b',
        text: 'View only, so that the bot cannot make mistakes.',
      },
      {
        id: 'c',
        text: 'Every permission, stored in a text file on the same server.',
      },
      {
        id: 'd',
        text: 'View and trade, restricted to your server’s IP and with an expiry date.',
      },
    ],
    answer: 'd',
    explanation:
      'A bot needs to read and to trade; it does not need to withdraw. Kraken recommends giving each key only the permissions it needs and keeping it in a password manager, never unencrypted, and Binance requires an IP restriction to enable withdrawals. With view only, the bot cannot trade. Even without withdrawal permission, a leaked key can be used to trade against its owner: in 2022, according to the press, a Binance user said that their leaked 3Commas key was used to buy thinly traded coins and push up their price.',
  },
  {
    id: 'stop',
    prompt:
      'Your sell stop is at $95. In a flash crash, the price goes from $95.20 to $91.00 with no trades in between and then rebounds to $98. If your stop-limit order has its limit at $94.50, what happens to each order?',
    options: [
      { id: 'a', text: 'Both orders sell at $95.' },
      {
        id: 'b',
        text: 'The stop-market order sells near $91.00, and the stop-limit order waits and sells at $94.50 when the price comes back up.',
      },
      {
        id: 'c',
        text: 'The stop-limit order sells at $91.00 and the stop-market order is not executed.',
      },
      {
        id: 'd',
        text: 'The exchange cancels the sale at $91.00 and pays you $95 instead.',
      },
    ],
    answer: 'b',
    explanation:
      'When the stop is touched, the stop order becomes a market order and is executed at the first available price, even if it is $4 lower. The stop-limit order becomes a limit order: it does not sell below $94.50, so it waits. Here the price came back and the order was executed; if the drop had continued, it would never have sold. The stop-market order guarantees the exit and not the price; the stop-limit order guarantees the price and not the exit.',
  },
  {
    id: 'oferta',
    prompt:
      'A seller says they are registered with SUGEF, promises 10% a month with a forex bot and pays bonuses for each person you bring in. How do you read that offer?',
    options: [
      {
        id: 'a',
        text: 'As a protected investment, because the SUGEF registration backs it.',
      },
      {
        id: 'b',
        text: 'As the Mirror Trading International pattern, with a fixed return, a bot nobody can inspect and referral bonuses; the registration is an anti-money-laundering control, not a guarantee.',
      },
      {
        id: 'c',
        text: 'As an offer supervised by SUGEVAL, which answers for forex losses.',
      },
      {
        id: 'd',
        text: 'As a real offer, if the seller shows balances growing in MetaTrader.',
      },
    ],
    answer: 'b',
    explanation:
      'Mirror Trading International promised at least 10% a month with a supposed forex bot, paid referral bonuses and showed fake balances in MetaTrader demo accounts; the CFTC called it the largest bitcoin fraud among its cases, with at least 29,421 bitcoins. The SUGEF registration that Ley 10961 requires is an anti-money-laundering control and does not protect against losses, and SUGEVAL warned in 2018 that forex investments fall outside its supervision.',
  },
]
