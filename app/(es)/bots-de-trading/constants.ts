import type {
  BotPart,
  ControlId,
  ControlState,
  DrillScore,
  FlagAd,
  FlagCategory,
  GapFieldId,
  GapPath,
  GapScenarioId,
  GapSetup,
  KeyOptionId,
  KeyReach,
  KeySeverity,
  KeyState,
  ReachText,
  RunawaySetup,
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
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bots-de-trading'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'piezas',
    title: 'Un bot son seis piezas y cada una falla a su manera',
  },
  {
    id: 'acceso',
    title:
      'Desde Costa Rica, la puerta es la API de un bróker o de una plataforma de cripto',
  },
  { id: 'limites', title: 'Los límites se escriben antes de la primera orden' },
  {
    id: 'llaves',
    title: 'Una llave de API abre la cuenta entera si usted lo permite',
  },
  { id: 'mercado-real', title: 'El mercado real no espera al bot' },
  {
    id: 'reglas-y-estafas',
    title: 'Las reglas que alcanzan a un bot y las estafas que usan la palabra',
  },
  { id: 'repaso', title: 'Repaso' },
]

export const SOURCES = {
  RTS_6: {
    id: 'eur-lex-rts-6',
    short: 'RTS 6',
    title: 'Commission Delegated Regulation (EU) 2017/589 (RTS 6)',
    publisher: 'Unión Europea (EUR-Lex)',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32017R0589',
    published: '2016-07-19',
    accessed: '2026-12-07',
    note: 'Controles que la Unión Europea exige a las empresas de inversión que operan con algoritmos. Publicado en el Diario Oficial el 31 de marzo de 2017. No rige en Costa Rica.',
  },
  SEC_KNIGHT_2013: {
    id: 'sec-knight-capital-2013',
    short: 'SEC',
    title: 'Release No. 34-70694: Knight Capital Americas LLC',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf',
    published: '2013-10-16',
    accessed: '2026-12-07',
    note: 'Orden administrativa sobre lo ocurrido el 1 de agosto de 2012, párrafos 13 a 28.',
  },
  SEC_KNIGHT_ACUERDO: {
    id: 'sec-knight-capital-comunicado-2013',
    short: 'SEC',
    title: 'Press Release 2013-222',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/press-releases/2013-222',
    published: '2013-10-16',
    accessed: '2026-12-07',
    note: 'Acuerdo de Knight Capital: 12 millones de dólares para cerrar los cargos por violar la regla de acceso al mercado (15c3-5) y la Regulación SHO, sin aceptar ni negar los hechos.',
  },
  SEC_CFTC_2010: {
    id: 'sec-cftc-6-de-mayo-2010',
    short: 'SEC y CFTC',
    title: 'Findings Regarding the Market Events of May 6, 2010',
    publisher:
      'U.S. Securities and Exchange Commission y Commodity Futures Trading Commission',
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
    note: 'Nota de investigación del personal de la SEC.',
  },
  NYSE_STOPS_2015: {
    id: 'nyse-ordenes-stop-2015',
    short: 'NYSE',
    title: 'Aviso a clientes sobre el retiro de las órdenes stop y GTC',
    publisher: 'New York Stock Exchange',
    url: 'https://www.nyse.com/publicdocs/NYSE_Client_Notice_Removal_of_Stop_and_GTC_orders_112015.pdf',
    published: '2015-11-16',
    accessed: '2026-12-07',
    note: 'Título descrito en español. El aviso anunciaba el cambio desde el 26 de febrero de 2016, sujeto a un trámite ante la SEC, y no da la razón.',
  },
  COINDESK_3COMMAS: {
    id: 'coindesk-3commas-2022',
    short: 'CoinDesk',
    title: 'Filtración de una supuesta base de llaves de API de 3Commas',
    publisher: 'CoinDesk',
    url: 'https://www.coindesk.com/tech/2022/12/28/anonymous-twitter-user-leaks-alleged-3commas-api-database',
    published: '2022-12-28',
    accessed: '2026-12-07',
    note: 'Título descrito en español; nota actualizada el 29 de diciembre de 2022. Fuente de prensa: no hay un informe de un regulador entre las fuentes, así que las cifras son aproximadas.',
  },
  COINTELEGRAPH_3COMMAS: {
    id: 'cointelegraph-3commas-2022',
    short: 'Cointelegraph',
    title: 'El director de 3Commas confirma la filtración de llaves de API',
    publisher: 'Cointelegraph',
    url: 'https://cointelegraph.com/news/3commas-ceo-confirms-api-key-leak-following-warning-from-cz',
    published: '2022-12-28',
    accessed: '2026-12-07',
    note: 'Título descrito en español. Fuente de prensa: no hay un informe de un regulador entre las fuentes, así que las cifras son aproximadas.',
  },
  FTI_2025: {
    id: 'fti-caida-cripto-octubre-2025',
    short: 'FTI Consulting',
    title: 'The Crypto Crash of October 2025',
    publisher: 'FTI Consulting',
    url: 'https://www.fticonsulting.com/insights/articles/crypto-crash-october-2025-leverage-met-liquidity',
    published: '2025-12-24',
    accessed: '2026-12-07',
    note: 'Fuente secundaria: el análisis de una consultora. No hay un informe de un regulador entre las fuentes, así que las cifras son aproximadas.',
  },
  THE_BLOCK_2025: {
    id: 'the-block-compensacion-binance-2025',
    short: 'The Block',
    title: 'Binance compensa a sus usuarios tras la caída del 10 de octubre',
    publisher: 'The Block',
    url: 'https://www.theblock.co/news/markets/2025-10-12-binance-pays-283-million-in-compensation-following-fridays-depegs-covering-user-losses-374295',
    published: '2025-10-12',
    accessed: '2026-12-07',
    note: 'Título descrito en español. Fuente de prensa: no hay un informe de un regulador entre las fuentes, así que las cifras son aproximadas.',
  },
  CFTC_8854: {
    id: 'cftc-comunicado-8854-24',
    short: 'CFTC',
    title: 'Press Release 8854-24',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8854-24',
    published: '2024-01-25',
    accessed: '2026-12-07',
    note: 'Anuncia el aviso al público «AI Won’t Turn Trading Bots into Money Machines».',
  },
  CFTC_AVISO: {
    id: 'cftc-aviso-bots-vigente',
    short: 'CFTC, aviso',
    title: 'SI Won’t Turn Trading Bots into Money Machines',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/SITradingBots.html',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Versión vigente del aviso de enero de 2024, que cambió «AI» por «SI» (superinteligencia) en el título. La página no muestra fecha; la fecha es la de la consulta. Se cita solo para el funcionamiento de Mirror Trading International.',
  },
  CFTC_MTI_2022: {
    id: 'cftc-comunicado-8549-22',
    short: 'CFTC',
    title: 'Press Release 8549-22',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8549-22',
    published: '2022-06-30',
    accessed: '2026-12-07',
    note: 'Cargos contra Cornelius Johannes Steynberg y Mirror Trading International.',
  },
  CFTC_MTI_2023: {
    id: 'cftc-comunicado-8696-23',
    short: 'CFTC',
    title: 'Press Release 8696-23',
    publisher: 'Commodity Futures Trading Commission',
    url: 'https://www.cftc.gov/PressRoom/PressReleases/8696-23',
    published: '2023-04-27',
    accessed: '2026-12-07',
    note: 'Orden del 24 de abril de 2023 de un tribunal federal del distrito oeste de Texas contra Steynberg.',
  },
  FINRA_IA_FRAUDE: {
    id: 'finra-alerta-ia-y-fraude-2024',
    short: 'FINRA, SEC y NASAA',
    title: 'Artificial Intelligence (AI) and Investment Fraud',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/investors/insights/artificial-intelligence-and-investment-fraud',
    published: '2024-01-25',
    accessed: '2026-12-07',
    note: 'Alerta conjunta de la oficina de educación al inversionista de la SEC, NASAA y FINRA; copia publicada por FINRA.',
  },
  SEC_IA_2024: {
    id: 'sec-comunicado-2024-36',
    short: 'SEC',
    title: 'Press Release 2024-36',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/press-releases/2024-36',
    published: '2024-03-18',
    accessed: '2026-12-07',
    note: 'Acuerdos con Delphia (USA) Inc. y Global Predictions Inc. por afirmaciones falsas sobre su uso de inteligencia artificial.',
  },
  CFR_15C3_5: {
    id: 'cfr-regla-15c3-5',
    short: 'Regla 15c3-5',
    title: '17 CFR 240.15c3-5',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/cfr/text/17/240.15c3-5',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Texto vigente de la regla de acceso al mercado de la SEC; la fecha es la de la consulta.',
  },
  IRS_RETENCION: {
    id: 'irs-retencion-no-residentes',
    short: 'IRS, retención',
    title: 'NRA withholding',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/nra-withholding',
    published: '2026-03-14',
    accessed: '2026-12-07',
    note: 'Fecha de la última revisión de la página.',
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
  FINRA_26_10: {
    id: 'finra-aviso-26-10',
    short: 'FINRA',
    title: 'Regulatory Notice 26-10',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/rules-guidance/notices/26-10',
    published: '2026-04-20',
    accessed: '2026-12-06',
    note: 'Elimina la designación de pattern day trader y su patrimonio mínimo de 25 000 dólares. Rige desde el 4 de junio de 2026; los brókers tienen hasta el 20 de octubre de 2027 para aplicarla.',
  },
  OBSERVADOR_SUGEVAL_IA: {
    id: 'el-observador-supervision-ia-2026-06-15',
    short: 'El Observador',
    title:
      'Supervisión bursátil se prepara para el auge de la inteligencia artificial en las inversiones',
    publisher: 'El Observador',
    url: 'https://observador.cr/supervision-bursatil-se-prepara-para-el-auge-de-la-inteligencia-artificial-en-las-inversiones/',
    published: '2026-06-15',
    accessed: '2026-12-07',
    note: 'Fuente de prensa. Atribuye a SUGEVAL el principio de «misma actividad, mismo riesgo, misma regulación» y no menciona una norma suya sobre IA.',
  },
  SUGEVAL_ALERTAS: {
    id: 'sugeval-alertas-al-inversionista',
    short: 'SUGEVAL',
    title: 'Alertas al inversionista',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/alertas-al-inversionista.html',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Lista de entidades no inscritas en el Registro Nacional de Valores e Intermediarios. La página no fecha cada entrada; la fecha es la de la consulta.',
  },
  SUGEVAL_FOREX_2018: {
    id: 'sugeval-advertencia-forex-2018',
    short: 'SUGEVAL',
    title: 'Advertencia al público sobre las inversiones en FOREX',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/content/dam/sugeval/informacion-para-inversionistas/documentos-alertas/comunicado-forex.pdf',
    published: '2018-11-22',
    accessed: '2026-12-06',
  },
  CRIPTONOTICIAS_BCCR_2017: {
    id: 'criptonoticias-bccr-2017',
    short: 'CriptoNoticias',
    title:
      'El Banco Central de Costa Rica aclara que quienes usan criptomonedas actúan bajo su propio riesgo',
    publisher: 'CriptoNoticias',
    url: 'https://www.criptonoticias.com/banca-seguros/banco-central-costa-rica-aclara-usuarios-negocios-criptomonedas-actuan-bajo-propio-riesgo/',
    published: '2017-10-10',
    accessed: '2026-12-07',
    note: 'Título descrito en español. Fuente secundaria: el pronunciamiento original del BCCR no se pudo abrir.',
  },
  LEY_10961_CONSORTIUM: {
    id: 'consortium-ley-10961',
    short: 'Consortium Legal',
    title: 'Regulación de activos virtuales en Costa Rica',
    publisher: 'Consortium Legal',
    url: 'https://consortiumlegal.com/2026/06/24/regulacion-activos-virtuales-costa-rica/',
    published: '2026-06-24',
    accessed: '2026-12-06',
    note: 'Publicación en La Gaceta el 19 de junio de 2026, vigencia a los tres meses y alcance de la reforma.',
  },
  LEY_10961_LEXLATIN: {
    id: 'lexlatin-ley-10961',
    short: 'LexLatin',
    title:
      'Costa Rica: proveedores de activos virtuales y el cambio de la Ley 10961',
    publisher: 'LexLatin',
    url: 'https://lexlatin.com/opinion/costa-rica-proveedores-activos-virtuales-cambio-ley-10961',
    published: '2026-10-02',
    accessed: '2026-12-06',
  },
  FINANCIERO_APPS: {
    id: 'el-financiero-apps-para-invertir-2026-07',
    short: 'El Financiero',
    title: 'Cómo funcionan las apps para invertir en Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/como-funcionan-las-apps-para-invertir-en/INQADBFTMJE7FPYKLETB3Y2UQQ/story/',
    published: '2026-07-08',
    accessed: '2026-12-06',
  },
  BCCR_IMCE_2026_10: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, coyuntura',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Riqueza financiera del sector privado (páginas 30 y 34), negociación en la Bolsa Nacional de Valores (páginas 38 y 43), Tasa Básica Pasiva y tasas activas y pasivas negociadas a setiembre de 2026 (páginas 45 y 47), premio por ahorrar en colones (página 48), y tasas de Tesoro Directo y TUDES (página 53).',
  },
  SEMANARIO_ICE_2024: {
    id: 'semanario-universidad-racionamiento-2024',
    short: 'Semanario Universidad',
    title: 'ICE anuncia racionamientos de electricidad',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/ice-anuncia-racionamientos-de-electricidad-por-descenso-critico-en-caudales-de-hidroelectricas-e-incumplimiento-de-plantas-termicas-alquiladas/',
    published: '2024-05-07',
    accessed: '2026-12-07',
    note: 'Título resumido. Fuente secundaria.',
  },
  TIMEANDDATE_SAN_JOSE: {
    id: 'timeanddate-san-jose',
    short: 'timeanddate.com',
    title: 'Time Zone in San Jose, Costa Rica',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/zone/costa-rica/san-jose',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha: UTC−6, sin cambio de hora en 2026 ni en la lista de 2020 a 2029.',
  },
  TIMEANDDATE_NUEVA_YORK: {
    id: 'timeanddate-nueva-york-2026',
    short: 'timeanddate.com',
    title: 'Cambios de hora de 2026 en Nueva York',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/change/usa/new-york',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Sitio de referencia, no una fuente oficial. El título es una descripción.',
  },
  NYSE_HORARIO: {
    id: 'nyse-horario-2026',
    short: 'NYSE',
    title: 'Holidays and Trading Hours',
    publisher: 'New York Stock Exchange',
    url: 'https://www.nyse.com/markets/hours-calendars',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Sesión principal y feriados de 2026.',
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
  IBKR_MINIMOS: {
    id: 'ibkr-minimos',
    short: 'IBKR, mínimos',
    title: 'Required minimums',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/accounts/required-minimums.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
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
  IBKR_API_REQUISITOS: {
    id: 'ibkr-api-requisitos',
    short: 'IBKR, API',
    title: 'TWS API, Requirements',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/requirements',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_REAUTENTICACION: {
    id: 'ibkr-api-reautenticacion',
    short: 'IBKR, API',
    title: 'TWS API, Daily & Weekly Reauthentication',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/tws-settings/daily-weekly-reauthentication',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_2FA: {
    id: 'ibkr-api-dos-factores',
    short: 'IBKR, API',
    title: 'TWS API, Supported Two Factor Authentication',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/supported-two-factor-authentication-2-fa',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_RITMO: {
    id: 'ibkr-api-limites-de-ritmo',
    short: 'IBKR, API',
    title: 'TWS API, Pacing Limitations',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/pacing-limitations',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_LIMITACIONES: {
    id: 'ibkr-api-limitaciones',
    short: 'IBKR, API',
    title: 'TWS API Limitations',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/notes-limitations/tws-api-limitations',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_PRECAUCIONES: {
    id: 'ibkr-api-precauciones',
    short: 'IBKR, API',
    title: 'TWS API, Order Precautions',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/tws-settings/order-precautions',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_API_ID: {
    id: 'ibkr-api-id-de-orden',
    short: 'IBKR, API',
    title: 'TWS API, Order ID',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/docs/tws-api/doc/quick-start/order-id',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_WEB_API: {
    id: 'ibkr-web-api',
    short: 'IBKR, Web API',
    title: 'Web API documentation',
    publisher: 'Interactive Brokers (IBKR Campus)',
    url: 'https://www.interactivebrokers.com/campus/ibkr-api-page/webapi-doc/',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  IBKR_DATOS: {
    id: 'ibkr-precios-de-datos',
    short: 'IBKR, datos',
    title: 'Market Data Pricing',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/market-data-pricing.php',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Precios de lista leídos ese día.',
  },
  ALPACA_ORDENES: {
    id: 'alpaca-ordenes',
    short: 'Alpaca',
    title: 'Orders at Alpaca',
    publisher: 'Alpaca',
    url: 'https://docs.alpaca.markets/docs/orders-at-alpaca',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  ALPACA_PAPEL: {
    id: 'alpaca-operar-en-papel',
    short: 'Alpaca',
    title: 'Paper Trading',
    publisher: 'Alpaca',
    url: 'https://docs.alpaca.markets/docs/paper-trading',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  ALPACA_PAISES: {
    id: 'alpaca-paises',
    short: 'Alpaca',
    title: 'Countries Alpaca is available',
    publisher: 'Alpaca',
    url: 'https://alpaca.markets/support/countries-alpaca-is-available',
    published: '2026-02',
    accessed: '2026-12-07',
    note: 'El artículo no nombra países y pide escribir a soporte para preguntar.',
  },
  TRADIER_2021: {
    id: 'tradier-apertura-75-paises-2021',
    short: 'Tradier',
    title:
      'Comunicado sobre la apertura digital de cuentas para clientes de 75 países',
    publisher: 'Tradier',
    url: 'https://tradier.com/company/press/tradier-brokerage-announces-a-new-digital-onboarding-process-for-customers-of-75-countries-to-enhance-the-experience-for-the-global-active-trading-community-and-its-marketplace-of-platforms',
    published: '2021-07-06',
    accessed: '2026-12-07',
    note: 'Título descrito en español. No nombra los países.',
  },
  SCHWAB_API: {
    id: 'schwab-productos-api',
    short: 'Schwab',
    title: 'API Products',
    publisher: 'Charles Schwab',
    url: 'https://developer.schwab.com/products',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Página sin fecha (© 2026). La API individual es para la cuenta propia del cliente en Schwab; no menciona las cuentas internacionales.',
  },
  TRADESTATION_PAISES: {
    id: 'tradestation-paises',
    short: 'TradeStation',
    title: 'Countries',
    publisher: 'TradeStation',
    url: 'https://getstarted.tradestation.com/Subscription/Countries.aspx',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Lista de países para la dirección del formulario de apertura. Incluye, por ejemplo, a Afganistán, así que no prueba que acepte residentes de un país.',
  },
  SAXO_OPENAPI: {
    id: 'saxo-openapi',
    short: 'Saxo',
    title: 'OpenAPI, Learn',
    publisher: 'Saxo Bank',
    url: 'https://www.developer.saxo/openapi/learn',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  KRAKEN_PAISES: {
    id: 'kraken-jurisdicciones',
    short: 'Kraken',
    title: 'Where is Kraken licensed or regulated?',
    publisher: 'Kraken',
    url: 'https://support.kraken.com/articles/where-is-kraken-licensed-or-regulated',
    published: '2026-12-01',
    accessed: '2026-12-07',
    note: 'Lista de 14 jurisdicciones prohibidas, sin Costa Rica.',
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
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  KRAKEN_FEES: {
    id: 'kraken-comisiones',
    short: 'Kraken',
    title: 'Kraken Pro: comisiones',
    publisher: 'Kraken',
    url: 'https://www.kraken.com/pro/fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  BYBIT_PAISES: {
    id: 'bybit-paises-restringidos',
    short: 'Bybit',
    title: 'Service Restricted Countries',
    publisher: 'Bybit',
    url: 'https://www.bybit.com/en/help-center/article/Service-Restricted-Countries',
    published: '2026-10-16',
    accessed: '2026-12-07',
    note: 'Costa Rica no está en la lista.',
  },
  OKX_PAISES: {
    id: 'okx-divulgacion-de-riesgos',
    short: 'OKX',
    title: 'Risk and Compliance Disclosure',
    publisher: 'OKX',
    url: 'https://www.okx.com/help/risk-compliance-disclosure',
    published: '2026-11-14',
    accessed: '2026-12-07',
    note: 'Costa Rica no está entre los lugares restringidos.',
  },
  BINANCE_P2P: {
    id: 'binance-p2p-colones',
    short: 'Binance',
    title: 'Mercado P2P de USDT en colones',
    publisher: 'Binance',
    url: 'https://p2p.binance.com/en/trade/all-payments/USDT?fiat=CRC',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Anuncios de venta entre ₡447,50 y ₡471,00 por USDT.',
  },
  BINANCE_PAISES: {
    id: 'binance-paises-prohibidos',
    short: 'Binance',
    title: 'List of Prohibited Countries',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/about-legal/list-of-prohibited-countries',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'El 7 de diciembre de 2026 la página no mostraba ninguna lista.',
  },
  BINANCE_FEES: {
    id: 'binance-comisiones',
    short: 'Binance',
    title: 'Comisiones de negociación al contado',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/fee/trading',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  BINANCE_LLAVES: {
    id: 'binance-llaves-de-api',
    short: 'Binance',
    title: 'How to Create API Keys on Binance',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/support/faq/how-to-create-api-keys-on-binance-360002502072',
    published: '2026-11-06',
    accessed: '2026-12-07',
    note: 'Publicada el 9 de abril de 2018 y actualizada el 6 de noviembre de 2026.',
  },
  COINBASE_CREAR_ORDEN: {
    id: 'coinbase-crear-orden',
    short: 'Coinbase',
    title: 'Advanced Trade API, Create Order',
    publisher: 'Coinbase',
    url: 'https://docs.cdp.coinbase.com/api-reference/advanced-trade-api/rest-api/orders/create-order',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  COINBASE_IDENTIDAD: {
    id: 'coinbase-verificacion-de-identidad',
    short: 'Coinbase',
    title: 'Verify your identity on Coinbase',
    publisher: 'Coinbase',
    url: 'https://help.coinbase.com/en/coinbase/getting-started/getting-started-with-coinbase/id-doc-verification',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'La tabla de documentos incluye a Costa Rica, pero la página aclara que no indica dónde se ofrecen los servicios.',
  },
  COINBASE_ADVANCED: {
    id: 'coinbase-advanced-trade',
    short: 'Coinbase',
    title: 'Advanced Trade APIs overview',
    publisher: 'Coinbase',
    url: 'https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  TRADINGVIEW_WEBHOOKS: {
    id: 'tradingview-webhooks',
    short: 'TradingView',
    title: 'About webhooks',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/support/solutions/43000529348-about-webhooks/',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Página sin fecha (© 2026).',
  },
  TRADINGVIEW_PRECIOS: {
    id: 'tradingview-precios',
    short: 'TradingView, precios',
    title: 'Pricing',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pricing/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Precios por mes con pago anual; los de pago mensual no se mostraron.',
  },
  DIGITALOCEAN: {
    id: 'digitalocean-precios-droplets',
    short: 'DigitalOcean',
    title: 'Droplet pricing',
    publisher: 'DigitalOcean',
    url: 'https://www.digitalocean.com/pricing/droplets',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Precios de lista leídos ese día.',
  },
  MQL5_VPS: {
    id: 'mql5-hospedaje-virtual',
    short: 'MQL5',
    title: 'Virtual Hosting',
    publisher: 'MetaQuotes (MQL5)',
    url: 'https://www.mql5.com/en/vps',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Precios de lista leídos ese día. La latencia y la disponibilidad las afirma el vendedor.',
  },
  QUANTCONNECT: {
    id: 'quantconnect-precios',
    short: 'QuantConnect, precios',
    title: 'Pricing',
    publisher: 'QuantConnect',
    url: 'https://www.quantconnect.com/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026, también en su versión en Markdown. Precios en dólares.',
  },
  METAQUOTES: {
    id: 'metaquotes-trading-automatico',
    short: 'MetaQuotes',
    title: 'Automated trading',
    publisher: 'MetaQuotes',
    url: 'https://www.metatrader5.com/en/automated-trading',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Página sin fecha; la fecha es la de la consulta.',
  },
  XTB_PAISES: {
    id: 'xtb-paises',
    short: 'XTB',
    title: 'Which countries do you accept clients from?',
    publisher: 'XTB',
    url: 'https://www.xtb.com/int/help-center/trading-account-2-4/which-countries-do-you-accept-clients-from',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Lista vigente desde marzo de 2026 para XTB International Limited.',
  },
  XTB_WARNING: {
    id: 'xtb-aviso',
    short: 'XTB',
    title: 'Aviso de riesgo en el sitio de XTB para el Reino Unido',
    publisher: 'XTB',
    url: 'https://www.xtb.com/en',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo de XTB Limited, la filial del Reino Unido, leído ese día: 78% de las cuentas minoristas pierde con CFD de este proveedor.',
  },
  IG_CHARGES: {
    id: 'ig-cargos-reino-unido',
    short: 'IG',
    title: 'Cargos y comisiones de IG en su sitio del Reino Unido',
    publisher: 'IG Group',
    url: 'https://www.ig.com/uk/charges',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 70% de las cuentas minoristas pierde con spread bets y CFD de este proveedor. La misma página describe la prima del stop garantizado.',
  },
  CMC_WARNING: {
    id: 'cmc-markets-aviso-reino-unido',
    short: 'CMC Markets',
    title: 'Aviso de riesgo en el sitio de CMC Markets para el Reino Unido',
    publisher: 'CMC Markets',
    url: 'https://www.cmcmarkets.com/en-gb/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 69% de las cuentas minoristas pierde.',
  },
  SAXO_WARNING: {
    id: 'saxo-aviso-reino-unido',
    short: 'Saxo',
    title: 'Aviso de riesgo en el sitio de Saxo para el Reino Unido',
    publisher: 'Saxo',
    url: 'https://www.home.saxo/en-gb',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 61% de las cuentas minoristas pierde.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  BOT: {
    id: 'bot-de-trading',
    term: 'Bot de trading',
    definition:
      'Programa que lee precios, aplica reglas escritas de antemano y envía órdenes a un bróker o a una plataforma sin que una persona apruebe cada una.',
  },
  API: {
    id: 'api',
    term: 'API',
    definition:
      'Entrada que un bróker o una plataforma abre para programas: por ahí un bot lee precios y envía órdenes sin usar la pantalla. Del inglés application programming interface.',
  },
  LLAVE_API: {
    id: 'llave-de-api',
    term: 'Llave de API',
    definition:
      'Código que una plataforma entrega para que un programa entre a una cuenta con los permisos que se le asignen, como consultar, operar o retirar. En inglés, API key.',
  },
  CONCILIACION: {
    id: 'conciliacion',
    term: 'Conciliación',
    definition:
      'Comparar las órdenes y posiciones que el bot cree tener con las que registra el bróker, y corregir el registro propio antes de enviar algo nuevo.',
  },
  WEBHOOK: {
    id: 'webhook',
    term: 'Webhook',
    definition:
      'Aviso automático que una plataforma envía a la dirección de un servidor cuando pasa algo, por ejemplo cuando se cumple una alerta de precio.',
  },
  EXPERT_ADVISOR: {
    id: 'expert-advisor',
    term: 'Expert Advisor',
    definition:
      'Nombre que MetaTrader da a un robot de trading escrito en su lenguaje, MQL5.',
  },
  CONTROLES_PREVIOS: {
    id: 'controles-previos',
    term: 'Controles previos',
    definition:
      'Revisiones automáticas de cada orden antes de enviarla: tamaño, precio razonable, posición máxima, pérdida del día y cantidad de órdenes. En inglés, pre-trade controls.',
  },
  COLLAR: {
    id: 'collar-de-precios',
    term: 'Collar de precios',
    definition:
      'Banda alrededor del último precio fuera de la cual un sistema rechaza o cancela una orden, para no comprar ni vender a un precio absurdo. En inglés, price collar.',
  },
  INTERRUPTOR: {
    id: 'interruptor-de-emergencia',
    term: 'Interruptor de emergencia',
    definition:
      'Mecanismo que cancela todas las órdenes pendientes de un bot, cierra sus posiciones si hace falta y lo deja apagado hasta que una persona lo vuelva a encender. En inglés, kill switch.',
  },
  LATIDO: {
    id: 'latido',
    term: 'Latido',
    definition:
      'Señal periódica con la que un bot avisa que sigue funcionando. Si deja de llegar, se dispara una alerta o la plataforma cancela las órdenes. En inglés, heartbeat.',
  },
  LISTA_IP: {
    id: 'lista-de-ip-permitidas',
    term: 'Lista de IP permitidas',
    definition:
      'Restricción que hace que una llave de API funcione solo desde las direcciones de internet anotadas, como la del servidor donde corre el bot. En inglés, IP allowlist.',
  },
  DOS_FACTORES: {
    id: 'autenticacion-de-dos-factores',
    term: 'Autenticación de dos factores',
    definition:
      'Ingreso que pide, además de la contraseña, un segundo comprobante, como un código generado en el teléfono. En inglés, two-factor authentication o 2FA.',
  },
  CAIDA_RELAMPAGO: {
    id: 'caida-relampago',
    term: 'Caída relámpago',
    definition:
      'Desplome de varios puntos porcentuales en pocos minutos, seguido de una recuperación casi igual de rápida. En inglés, flash crash.',
  },
  PAUSA: {
    id: 'pausa-de-negociacion',
    term: 'Pausa de negociación',
    definition:
      'Suspensión breve que la bolsa aplica a un valor cuyo precio se sale de una banda en poco tiempo. En Estados Unidos, el mecanismo se llama Limit Up-Limit Down.',
  },
  PONZI: {
    id: 'esquema-ponzi',
    term: 'Esquema Ponzi',
    definition:
      'Fraude que paga supuestas ganancias a los primeros participantes con la plata de quienes entran después, sin una inversión real que las produzca.',
  },
  OPERAR_EN_PAPEL: {
    id: 'operar-en-papel',
    term: 'Operar en papel',
    definition:
      'Practicar compras y ventas con plata ficticia para ensayar un método sin arriesgar nada. En inglés, paper trading.',
  },
  PUESTO_DE_BOLSA: {
    id: 'puesto-de-bolsa',
    term: 'Puesto de bolsa',
    definition:
      'Intermediario autorizado por la SUGEVAL para comprar y vender valores en la Bolsa Nacional de Valores por cuenta de sus clientes.',
  },
  CFD: {
    id: 'cfd',
    term: 'CFD (contrato por diferencias)',
    definition:
      'Contrato con un proveedor que paga o cobra la variación de precio de un activo sin que el cliente lo compre. Se opera con apalancamiento.',
  },
  ORDEN_A_MERCADO: {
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
  ORDEN_STOP: {
    id: 'orden-stop',
    term: 'Orden stop',
    definition:
      'Orden que espera a que el precio toque un nivel y entonces se convierte en orden a mercado. Como salida con pérdida limitada se llama stop loss.',
  },
  ORDEN_STOP_LIMITE: {
    id: 'orden-stop-limite',
    term: 'Orden stop-límite',
    definition:
      'Orden que, al tocarse el nivel del stop, se convierte en orden límite en vez de orden a mercado. En inglés, stop-limit order.',
  },
  DESLIZAMIENTO: {
    id: 'deslizamiento',
    term: 'Deslizamiento',
    definition:
      'Diferencia entre el precio que se esperaba y el precio al que la orden se ejecuta. En inglés, slippage.',
  },
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Apalancamiento',
    definition:
      'Uso de plata prestada por la plataforma para controlar una posición mayor que el capital propio. Con 10 a 1, las ganancias y las pérdidas se multiplican por diez.',
  },
  LIQUIDACION_FORZOSA: {
    id: 'liquidacion-forzosa',
    term: 'Liquidación forzosa',
    definition:
      'Cierre de una posición apalancada que hace la plataforma, sin esperar una orden del cliente, cuando el margen ya no alcanza.',
  },
  STABLECOIN: {
    id: 'stablecoin',
    term: 'Stablecoin',
    definition:
      'Criptoactivo diseñado para mantener un valor fijo, casi siempre un dólar, respaldado por reservas de su emisor.',
  },
  W_8BEN: {
    id: 'w-8ben',
    term: 'Formulario W-8BEN',
    definition:
      'Formulario del IRS con el que una persona que no es estadounidense lo declara ante su bróker o banco de Estados Unidos, que lo usa para saber cuánto retener.',
  },
  PSAV: {
    id: 'psav',
    term: 'PSAV',
    definition:
      'Proveedor de servicios de activos virtuales: la figura que la ley costarricense obliga a inscribirse ante la SUGEF.',
  },
} satisfies Record<string, GlossaryTerm>

export const BOT_PARTS: BotPart[] = [
  {
    id: 'datos',
    name: 'Datos de mercado',
    english: 'market data',
    does: 'Recibe precios y volúmenes del bróker o de un proveedor y se los pasa a la señal. Si el dato llega tarde o incompleto, todo lo demás decide sobre un mercado que ya cambió.',
    fails:
      'Al 7 de diciembre de 2026, las cotizaciones gratuitas en tiempo real de Interactive Brokers para acciones de Estados Unidos venían de Cboe One e IEX: no son consolidadas, así que no muestran el mejor precio de todo el mercado. La cuenta de papel de Alpaca recibe solo datos de IEX.',
    limits:
      'Saber de dónde vienen los precios que paga, comparar la hora del último precio con el reloj y no operar si el dato se quedó viejo.',
    sources: [SOURCES.IBKR_DATOS, SOURCES.ALPACA_PAPEL],
  },
  {
    id: 'senal',
    name: 'Señal',
    english: 'signal',
    does: 'Aplica las reglas escritas a los datos y decide comprar, vender o esperar. Puede ser código propio o una alerta de una plataforma de gráficos que llega por webhook.',
    fails:
      'La regla puede haber funcionado solo con los datos del pasado. Si llega como alerta de TradingView, el envío se cancela cuando el servidor que la recibe tarda más de tres segundos en responder, y a veces la entrega falla; el fallo queda en el historial de alertas.',
    limits:
      'Probar la regla con datos que no se usaron para diseñarla, contestar cada alerta de inmediato y trabajar después, y revisar que cada alerta se ejecutó una sola vez.',
    sources: [SOURCES.TRADINGVIEW_WEBHOOKS],
  },
  {
    id: 'riesgo',
    name: 'Gestor de riesgo',
    english: 'risk manager',
    does: 'Revisa cada orden antes de enviarla contra límites fijados de antemano: tamaño, precio, posición máxima, pérdida del día y cantidad de órdenes por minuto.',
    fails:
      'Falta o alguien lo apaga. La plataforma de Interactive Brokers permite a quien usa la API desactivar sus avisos de precaución para órdenes. En Knight Capital, la SEC encontró que los controles no podían bloquear órdenes que superaban los límites de capital de la firma.',
    limits:
      'Escribir los límites aparte de la estrategia, de modo que la señal no pueda saltárselos, y probarlos con un error provocado a propósito antes de operar con plata real.',
    sources: [SOURCES.IBKR_API_PRECAUCIONES, SOURCES.SEC_KNIGHT_2013],
  },
  {
    id: 'ejecucion',
    name: 'Ejecución de órdenes',
    english: 'order execution',
    does: 'Convierte la decisión en una orden del tipo correcto, la envía por la API con un identificador propio y sigue su estado hasta que se ejecuta o se cancela.',
    fails:
      'Una reconexión puede reenviar una orden que ya había entrado. Los brókers limitan el ritmo: con las 100 líneas de datos que trae por defecto, la TWS API de Interactive Brokers acepta 50 solicitudes por segundo y, si se activó la opción de rechazar las que pasan de ahí, corta la sesión después de tres violaciones; su Web API acepta 10 por segundo por usuario.',
    limits:
      'Un identificador propio por orden: en Coinbase, si se repite, la plataforma devuelve la orden que ya existe en vez de crear otra. Después de cada reconexión, pedir al bróker las órdenes abiertas y las ejecuciones antes de enviar algo nuevo.',
    sources: [
      SOURCES.IBKR_API_RITMO,
      SOURCES.IBKR_WEB_API,
      SOURCES.COINBASE_CREAR_ORDEN,
    ],
  },
  {
    id: 'vigilancia',
    name: 'Monitoreo y registros',
    english: 'monitoring and logging',
    does: 'Anota cada orden, ejecución y error, con la razón de cada decisión, y avisa a una persona cuando algo se sale de lo normal.',
    fails:
      'Avisos que nadie lee. El 1 de agosto de 2012, antes de la apertura, un sistema interno de Knight Capital envió 97 correos automáticos que mencionaban la falla; no estaban pensados como alertas y el personal no solía leerlos. Su monitor de riesgo dependía de que alguien lo mirara y no mostraba los límites.',
    limits:
      'Una alerta que llegue al teléfono, y un latido: si el bot deja de reportarse, la falta de señal es la alerta. Las reglas europeas para empresas de inversión exigen alertas en tiempo real dentro de los cinco segundos siguientes al evento.',
    sources: [SOURCES.SEC_KNIGHT_2013, SOURCES.RTS_6],
  },
  {
    id: 'interruptor',
    name: 'Interruptor de emergencia',
    english: 'kill switch',
    does: 'Cancela todas las órdenes pendientes, cierra la posición si hace falta y deja el bot apagado hasta que una persona lo vuelva a encender.',
    fails:
      'No existe o nadie sabe usarlo. Knight Capital no tenía un procedimiento para incidentes: mientras buscaban la falla en vivo, retiraron el código nuevo de los siete servidores que funcionaban bien, y eso empeoró el problema.',
    limits:
      'Un procedimiento escrito y ensayado, y un interruptor del lado de la plataforma: en Kraken, si el bot no renueva una cuenta regresiva, la plataforma cancela todas sus órdenes abiertas. Kraken sugiere renovarla cada 15 a 30 segundos con un plazo de 60 segundos.',
    sources: [SOURCES.SEC_KNIGHT_2013, SOURCES.KRAKEN_CANCELAR],
  },
]

export const HOSTING_COLUMNS: CompareColumn[] = [
  { id: 'donde', label: 'Dónde corre' },
  { id: 'incluye', label: 'Qué incluye' },
  { id: 'costo', label: 'Costo al mes' },
  { id: 'pendiente', label: 'Lo que queda por su cuenta' },
]

export const HOSTING_ROWS: CompareRow[] = [
  {
    id: 'papel',
    label: 'Práctica en papel',
    cells: {
      donde: 'Su computadora.',
      incluye:
        'Una cuenta de papel, como la de Alpaca: gratis, con solo un correo y datos de IEX.',
      costo: '$0',
      pendiente:
        'Que la computadora, la luz y el internet aguanten mientras el bot corre.',
    },
  },
  {
    id: 'nube',
    label: 'Servidor en la nube',
    cells: {
      donde: 'Un servidor pequeño, por ejemplo en Nueva York.',
      incluye:
        'Servidor de $6 con 1 GiB de memoria, paquete de datos de Interactive Brokers de $10 (gratis con $30 de comisiones en el mes) y alertas con webhook de TradingView Essential, a $12,95 con pago anual.',
      costo: 'Cerca de $29',
      pendiente:
        'Los respaldos (20% o 30% más sobre el precio del servidor), la autenticación semanal de Interactive Brokers, que a veces obliga a entrar a mano, y la seguridad de un servidor que guarda sus llaves.',
    },
  },
  {
    id: 'metatrader',
    label: 'Servidor de MetaTrader',
    cells: {
      donde: 'Un servidor virtual de MQL5.',
      incluye:
        'El robot (Expert Advisor) corriendo junto a la cuenta del bróker.',
      costo: '$10 a $15, según el plazo',
      pendiente:
        'La prueba gratis de 24 horas pasa sola a un plan pagado. La latencia de 0 a 5 milisegundos y la disponibilidad de 99,99% las afirma el vendedor.',
    },
  },
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      donde: 'Los servidores de QuantConnect.',
      incluye:
        'La configuración recomendada del plan Quant Researcher, con operación en vivo y hasta 20 avisos por hora.',
      costo: 'Cerca de $70 con pago anual ($844 al año)',
      pendiente:
        'La cuenta en un bróker conectado. El plan gratuito no opera en vivo.',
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
  { id: 'negocia', label: 'Qué se negocia' },
  { id: 'api', label: 'API' },
  { id: 'papel', label: 'Práctica' },
  { id: 'residentes', label: 'Residentes de Costa Rica' },
  { id: 'costos', label: 'Costos' },
]

export const PLATFORM_ROWS: CompareRow[] = [
  {
    id: 'ibkr',
    label: 'Interactive Brokers',
    cells: {
      negocia: 'Acciones, ETF y opciones, entre otros.',
      api: 'TWS API (con la plataforma TWS o IB Gateway abiertas) y Web API. Exige una cuenta IBKR Pro abierta y con fondos.',
      papel:
        'Cuenta de papel ligada a la real: se abre después de aprobar y fondear la cuenta.',
      residentes:
        'Sí. Al 6 de diciembre de 2026, su lista de países incluía a Costa Rica.',
      costos:
        'Al 6 de diciembre de 2026, mínimo de apertura de $0 y plan fijo de $0,005 por acción, con mínimo de $1 por orden. Paquete de datos de $10 al mes, gratis con $30 de comisiones.',
    },
  },
  {
    id: 'alpaca',
    label: 'Alpaca',
    cells: {
      negocia: 'Acciones de Estados Unidos.',
      api: 'Trading API, con llaves y dirección aparte para la cuenta de papel.',
      papel:
        'Cuenta solo de papel, gratis, con un correo y desde cualquier país: $100 000 ficticios y datos de IEX.',
      residentes:
        'Cuenta real: no confirmado. Su artículo de países, de febrero de 2026, no nombra ninguno y pide escribir a soporte.',
      costos: 'Papel: $0. Los costos de la cuenta real no se revisaron.',
    },
  },
  {
    id: 'otros-brokeres',
    label: 'Otros cuatro brókers',
    cells: {
      negocia:
        'Tradier, Schwab, TradeStation y Saxo: acciones y otros valores.',
      api: 'API propias. La de Schwab es para la cuenta del propio cliente, y la de Saxo, para clientes de Saxo.',
      papel: 'Saxo tiene un entorno de simulación; en los demás no se revisó.',
      residentes:
        'No se pudo confirmar en sus páginas al 7 de diciembre de 2026. La lista de países de TradeStation es de direcciones, no de requisitos.',
      costos: 'No se revisaron.',
    },
  },
  {
    id: 'kraken',
    label: 'Kraken',
    cells: {
      negocia: 'Criptoactivos.',
      api: 'API con llaves de permisos separados, incluido el acceso por WebSocket.',
      papel: 'No se revisó.',
      residentes:
        'Sí, por exclusión: Costa Rica no está en su lista de 14 jurisdicciones prohibidas, actualizada el 1 de diciembre de 2026.',
      costos:
        'Kraken Pro, nivel de entrada: de 0,40% a 0,80% por operación (6 de diciembre de 2026).',
    },
  },
  {
    id: 'bybit-okx',
    label: 'Bybit y OKX',
    cells: {
      negocia: 'Criptoactivos.',
      api: 'Tienen API; su documentación no se revisó.',
      papel: 'No se revisó.',
      residentes:
        'Sí, por exclusión: Costa Rica no aparece en la lista de Bybit (16 de octubre de 2026) ni en la de OKX (14 de noviembre de 2026).',
      costos: 'No se revisaron.',
    },
  },
  {
    id: 'binance',
    label: 'Binance',
    cells: {
      negocia: 'Criptoactivos, con un mercado P2P en colones.',
      api: 'API con llaves propias. Sin restricción de IP, una llave generada por Binance solo puede leer.',
      papel: 'No se revisó.',
      residentes:
        'Sí, en la práctica: el 6 de diciembre de 2026 tenía un mercado P2P de USDT en colones. El 7 de diciembre, su página de países prohibidos no mostraba ninguna lista.',
      costos:
        'Al 6 de diciembre de 2026, 0,10% por operación al contado y, en P2P, anuncios de venta entre ₡447,50 y ₡471,00 por USDT.',
    },
  },
  {
    id: 'coinbase',
    label: 'Coinbase',
    cells: {
      negocia: 'Criptoactivos.',
      api: 'Advanced Trade API.',
      papel: 'Tiene un entorno de pruebas (sandbox).',
      residentes:
        'No se pudo confirmar: su tabla de documentos de identidad incluye a Costa Rica, pero la misma página aclara que esa tabla no dice dónde ofrece sus servicios.',
      costos: 'No se revisaron.',
    },
  },
  {
    id: 'tradingview',
    label: 'TradingView',
    cells: {
      negocia: 'Gráficos y alertas.',
      api: 'Webhooks: avisa a un servidor suyo, que es el que manda la orden. Exige dos factores y usa solo los puertos 80 y 443.',
      papel: 'No se revisó.',
      residentes:
        'No se revisó. Un webhook no mueve plata: hacen falta el servidor y la cuenta en un bróker.',
      costos:
        'Webhooks desde el plan Essential, $12,95 al mes con pago anual. El plan gratuito tiene 3 alertas y no tiene webhooks.',
    },
  },
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      negocia: 'Lo que negocie el bróker o la plataforma conectada.',
      api: 'Programa, prueba y opera en vivo. Se conecta con Interactive Brokers, Alpaca, Tradier, Kraken y Binance, entre otros.',
      papel: 'No se revisó.',
      residentes:
        'Depende del bróker. Que QuantConnect lo liste no dice que ese bróker acepte residentes de Costa Rica.',
      costos:
        'El plan gratuito no opera en vivo. Configuración recomendada de Quant Researcher: $844 al año.',
    },
  },
  {
    id: 'metatrader',
    label: 'MetaTrader 5',
    cells: {
      negocia: 'Lo que ofrezca el bróker, como divisas o CFD.',
      api: 'Robots (Expert Advisors) en MQL5, propios, comprados o alquilados.',
      papel: 'Cuentas demo del bróker.',
      residentes:
        'Depende del bróker: MetaQuotes vende el programa y no presta servicios de inversión. Al 6 de diciembre de 2026, Costa Rica no estaba en la lista de países de XTB International, vigente desde marzo de 2026.',
      costos:
        'Servidor virtual de MQL5: $10 a $15 al mes. Los costos del CFD los fija el bróker.',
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
    label: 'Tradier, Schwab, TradeStation y Saxo',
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
    label: 'Bybit y OKX',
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

/** The example of the runaway lab: a cash account, one planned buy and a bot that forgets it bought. */
export const RUNAWAY_SETUP: RunawaySetup = {
  account: 10_000,
  planShares: 20,
  startPrice: 50,
  endPrice: 46,
  flatMinutes: 12,
  minutes: 60,
  tickSeconds: 10,
  noise: 0.04,
  seed: 20_120_801,
  commission: 1,
  halfSpread: 0.02,
  rateLimit: 2,
  lossLimit: 200,
}

export const RUNAWAY_CONTROLS: ToggleOption<ControlId>[] = [
  {
    id: 'posicion',
    label: 'Posición máxima de 20 acciones',
    hint: 'Bloquea cualquier compra que pase del plan.',
  },
  {
    id: 'ritmo',
    label: 'Tope de 2 órdenes por minuto',
    hint: 'Si el bot intenta una tercera, se apaga hasta que una persona lo revise.',
  },
  {
    id: 'perdida',
    label: 'Pérdida máxima del día de $200',
    hint: 'Al llegar ahí, el bot vende lo que tiene y se apaga.',
  },
  {
    id: 'interruptor',
    label: 'Interruptor de emergencia',
    hint: 'Una alerta le avisa cuando la posición pasa del plan, y usted lo activa unos minutos después.',
  },
]

export const NO_CONTROLS: ControlState = {
  posicion: false,
  ritmo: false,
  perdida: false,
  interruptor: false,
}

export const RUNAWAY_INITIAL: ControlState = {
  posicion: false,
  ritmo: false,
  perdida: false,
  interruptor: false,
}

export const REACTION_FIELDS: SliderDefinition<'reaccion'>[] = [
  {
    id: 'reaccion',
    label: 'Minutos hasta que usted activa el interruptor',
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
    label: 'Plan sin el error',
    color: 'muted',
    dashed: true,
  },
  { key: 'none', label: 'Error sin controles', color: 'bear' },
  { key: 'chosen', label: 'Error con los controles elegidos', color: 'signal' },
]

export const RUNAWAY_CHART_LABEL =
  'Valor de la cuenta minuto a minuto durante una hora: el plan sin el error, el error sin controles y el error con los controles elegidos.'

export const STOP_REASON_TEXT: Record<StopReason, string> = {
  ritmo: 'el tope de órdenes por minuto',
  perdida: 'la pérdida máxima del día',
  interruptor: 'el interruptor de emergencia',
}

export const KEY_OPTIONS: ToggleOption<KeyOptionId>[] = [
  {
    id: 'leer',
    label: 'Consultar saldos y órdenes',
    hint: 'El bot ve la cuenta.',
  },
  {
    id: 'operar',
    label: 'Crear y cancelar órdenes',
    hint: 'El permiso que el bot usa para operar.',
  },
  {
    id: 'retirar',
    label: 'Retirar fondos',
    hint: 'Sacar plata o criptoactivos de la plataforma.',
  },
  {
    id: 'transferir',
    label: 'Transferir a otras cuentas',
    hint: 'Pasar saldo a otra cuenta dentro de la plataforma.',
  },
  {
    id: 'ip',
    label: 'Solo desde la IP de su servidor',
    hint: 'La llave no funciona desde ninguna otra dirección.',
  },
  {
    id: 'vence',
    label: 'Fecha de vencimiento',
    hint: 'La llave deja de servir sola en esa fecha.',
  },
]

export const KEY_INITIAL: KeyState = {
  leer: true,
  operar: true,
  retirar: true,
  transferir: false,
  ip: false,
  vence: false,
}

export const KEY_REACH: Record<KeyReach, ReachText> = {
  completo: { label: 'Sí', hint: 'Opera y ve sus órdenes' },
  'a-ciegas': { label: 'A ciegas', hint: 'Opera sin ver saldos ni órdenes' },
  ninguno: { label: 'No', hint: 'No puede operar' },
}

export const SEVERITY_STYLES: Record<KeySeverity, SeverityStyle> = {
  grave: { label: 'Grave', tone: 'bad' },
  alto: { label: 'Alto', tone: 'bad' },
  medio: { label: 'Medio', tone: 'accent' },
  bajo: { label: 'Bajo', tone: 'default' },
  ninguno: { label: 'Ninguno', tone: 'good' },
}

/** What someone holding the key could do, by permission. */
export const KEY_THREATS = {
  mover:
    'Sacar la plata a una dirección o a una cuenta suya, desde cualquier computadora.',
  moverConIp:
    'Sacar la plata, pero solo si además logra entrar al servidor de la IP permitida.',
  operar:
    'Operar contra usted desde cualquier computadora, por ejemplo comprando caro una moneda poco negociada que él mismo vende.',
  operarConIp: 'Operar contra usted, pero solo si logra entrar a su servidor.',
  leer: 'Ver sus saldos, sus órdenes y su historial.',
  nada: 'Nada: la llave no tiene permisos.',
}

/** Rules that Binance and Kraken state on their own pages. */
export const KEY_PLATFORM_NOTES = {
  binanceRetiro:
    'Binance no aceptaría esta llave: exige restricción de IP para activar el permiso de retiro.',
  binanceLectura:
    'En Binance, una llave generada por la plataforma sin restricción de IP solo sirve para leer desde el 30 de enero de 2023, así que el bot no podría operar.',
  krakenRetiro:
    'Kraken advierte que una llave para operar con un tercero casi nunca necesita permiso de retiro.',
}

export const KEY_NO_NOTES =
  'Ninguna de las reglas de Binance y Kraken que revisa esta práctica objeta esta combinación.'

export const KEY_SOURCES: Source[] = [
  SOURCES.KRAKEN_LLAVES,
  SOURCES.BINANCE_LLAVES,
  SOURCES.COINTELEGRAPH_3COMMAS,
]

export const GAP_SETUP: GapSetup = {
  seed: 20_100_506,
  start: 100,
  ticksPerMinute: 6,
  calmMinutes: 30,
  minutes: 60,
  calmNoise: 0.08,
  shares: 100,
}

/** The six 10-second prices of the drop minute: each one jumps past the last. */
export const GAP_DROP = [99.5, 98, 95.2, 91, 84.5, 86]

export const GAP_PATHS: Record<GapScenarioId, GapPath> = {
  rebota: {
    after: [
      [88, 90.4, 92.1, 93.5, 94.6, 95.4],
      [96, 96.6, 97.1, 97.3, 97.6, 97.8],
    ],
    target: 98.2,
    noise: 0.07,
  },
  sigue: {
    after: [[86.4, 85.8, 86.2, 85.5, 85.1, 85.4]],
    target: 82,
    noise: 0.1,
  },
}

export const GAP_SCENARIOS: ChoiceOption<GapScenarioId>[] = [
  { value: 'rebota', label: 'Caída que rebota' },
  { value: 'sigue', label: 'Caída que sigue' },
]

export const GAP_FIELDS: SliderDefinition<GapFieldId>[] = [
  {
    id: 'stop',
    label: 'Precio del stop',
    min: 88,
    max: 99,
    step: 0.5,
    initial: 95,
    format: 'dollars-cents',
  },
  {
    id: 'distancia',
    label: 'Límite por debajo del stop',
    min: 0.1,
    max: 5,
    step: 0.1,
    initial: 0.5,
    format: 'dollars-cents',
  },
]

export const FLAG_CHOICES = 4

export const FLAG_SCORE_START: DrillScore = { right: 0, total: 0, streak: 0 }

export const FLAG_CATEGORIES: FlagCategory[] = [
  {
    id: 'garantia',
    name: 'Rendimiento garantizado o fijo',
    lesson:
      'El aviso de la CFTC de enero de 2024 sobre bots señala como alerta los rendimientos altos o garantizados: ninguna inteligencia artificial puede predecir el futuro ni los cambios bruscos del mercado.',
    sources: [SOURCES.CFTC_8854],
  },
  {
    id: 'retiro',
    name: 'Pide una llave con permiso de retiro',
    lesson:
      'Un bot que opera no necesita retirar. Kraken advierte que una llave para operar con un tercero casi nunca necesita ese permiso, y con él quien tenga la llave puede vaciar la cuenta.',
    sources: [SOURCES.KRAKEN_LLAVES],
  },
  {
    id: 'custodia',
    name: 'Hay que mandarle la plata al vendedor',
    lesson:
      'En un servicio legítimo, la plata se queda en su propia cuenta y el bot solo recibe permiso para operar. La alerta conjunta de la SEC, NASAA y FINRA señala los pedidos no solicitados de mover plata.',
    sources: [SOURCES.FINRA_IA_FRAUDE],
  },
  {
    id: 'caja-negra',
    name: 'Una IA secreta que no pierde',
    lesson:
      'La alerta conjunta de la SEC, NASAA y FINRA menciona plataformas que promocionan sistemas de IA que supuestamente no pueden perder. En marzo de 2024, la SEC multó a dos asesores por afirmaciones falsas sobre su uso de IA.',
    sources: [SOURCES.FINRA_IA_FRAUDE, SOURCES.SEC_IA_2024],
  },
  {
    id: 'referidos',
    name: 'Paga por traer a otros',
    lesson:
      'Mirror Trading International pagaba bonos por referidos y prometía al menos 10% al mes. Era un esquema Ponzi: pagaba con la plata de quienes entraban después y casi no operaba.',
    sources: [SOURCES.CFTC_AVISO],
  },
  {
    id: 'pantalla',
    name: 'Saldos que solo muestra el vendedor',
    lesson:
      'Mirror Trading International mostraba saldos falsos en cuentas demo de MetaTrader. Un saldo que crece en una pantalla que controla el vendedor no prueba que la plata exista.',
    sources: [SOURCES.CFTC_AVISO],
  },
  {
    id: 'presion',
    name: 'Presión para decidir ya',
    lesson:
      'La alerta conjunta de la SEC, NASAA y FINRA cuenta la presión para decidir rápido entre las tácticas de fraude: un plazo que vence en horas deja poco tiempo para averiguar quién está detrás de la oferta.',
    sources: [SOURCES.FINRA_IA_FRAUDE],
  },
  {
    id: 'sello',
    name: 'Usa un registro como garantía',
    lesson:
      'La inscripción ante la SUGEF que exige la Ley 10961 es un control contra el lavado de dinero. No es una licencia, no revisa la solvencia de nadie y no protege contra pérdidas.',
    sources: [SOURCES.LEY_10961_CONSORTIUM],
  },
  {
    id: 'ninguna',
    name: 'Ninguna de estas señales',
    lesson:
      'El texto no promete rendimientos ni pide su plata o sus llaves. Eso no vuelve rentable la estrategia: siguen valiendo los límites, la llave sin retiro, la práctica en papel y las comisiones, que la CFTC pide sumar antes de decidir.',
    sources: [SOURCES.CFTC_8854],
  },
]

/** Invented ads for the drill, in the order they are shown. */
export const FLAG_ADS: FlagAd[] = [
  {
    id: 'tres-por-ciento',
    flag: 'garantia',
    alsoFits: [],
    text: '«Nuestro bot de divisas rinde 3% diario garantizado. Usted no tiene que hacer nada: el algoritmo opera solo las 24 horas.»',
  },
  {
    id: 'todos-los-permisos',
    flag: 'retiro',
    alsoFits: [],
    text: '«Conecte su cuenta de Binance en dos minutos. Para que el bot reinvierta sus ganancias, cree una llave de API con todos los permisos activados, incluido el de retiro.»',
  },
  {
    id: 'sinpe-al-asesor',
    flag: 'custodia',
    alsoFits: [],
    text: '«Mande sus USDT a la billetera de nuestro asesor o hágale un SINPE a su número personal, y él activa el bot en 24 horas.»',
  },
  {
    id: 'ia-secreta',
    flag: 'caja-negra',
    alsoFits: ['garantia'],
    text: '«Copie las operaciones de nuestra IA propia, entrenada con datos que nadie más tiene. No podemos explicar cómo decide, pero no ha perdido ni una semana.»',
  },
  {
    id: 'amigos',
    flag: 'referidos',
    alsoFits: [],
    text: '«Por cada amigo que entre con al menos $100, usted recibe 10% de lo que deposite, y 5% de lo que depositen los amigos de su amigo.»',
  },
  {
    id: 'saldo-en-vivo',
    flag: 'pantalla',
    alsoFits: ['custodia'],
    text: '«Vea crecer su saldo en vivo en nuestra plataforma MetaTrader. Ahí aparece cada ganancia del bot en cuanto ocurre.»',
  },
  {
    id: 'ultimos-cupos',
    flag: 'presion',
    alsoFits: [],
    text: '«Quedan 3 cupos para el bot a precio de lanzamiento. La oferta vence hoy a medianoche: si lo piensa mucho, pierde el campo.»',
  },
  {
    id: 'inscritos',
    flag: 'sello',
    alsoFits: ['garantia'],
    text: '«Estamos inscritos ante la SUGEF, así que su inversión está protegida y respaldada por la ley costarricense.»',
  },
  {
    id: 'codigo-abierto',
    flag: 'ninguna',
    alsoFits: [],
    text: '«Programa de código abierto que conecta alertas de gráficos con su propia cuenta en un bróker. Usted lo instala en su servidor, guarda sus llaves y fija los límites. No promete rendimientos.»',
  },
]

export const KEY_POINTS: string[] = [
  'Un bot es una cadena: datos, señal, gestor de riesgo, ejecución, monitoreo y un interruptor de emergencia. En Knight Capital, las fallas estuvieron fuera de la señal: en la instalación del código, en las alertas y en el procedimiento para detenerlo.',
  'Al 7 de diciembre de 2026, una búsqueda no encontró ningún puesto de bolsa con API para clientes. Entre los brókers de acciones revisados el 6 y el 7 de diciembre, solo Interactive Brokers confirmaba en su página que acepta residentes de Costa Rica y abre su API a esas cuentas; en cripto, Kraken, Bybit y OKX los admitían por exclusión, algo que puede cambiar sin aviso.',
  'Los límites van antes de la primera orden real: posición máxima, tope de órdenes, pérdida máxima del día e interruptor de emergencia. Cada uno frena una falla distinta, y en el simulador el control de crédito del bróker solo frenó al bot cuando se acabó el efectivo.',
  'La llave de un bot lleva solo los permisos que usa, nunca el de retiro, con restricción de IP y vencimiento, y se guarda cifrada. Una llave de solo operar también puede usarse en contra de su dueño si se filtra.',
  'En una caída relámpago, un stop a mercado puede vender muy por debajo de su precio y un stop-límite puede no vender nunca. Las ofertas que garantizan rendimientos, piden su plata o pagan por referidos repiten el patrón de Mirror Trading International.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'acceso',
    prompt:
      'Usted vive en Costa Rica y quiere conectar un bot a un bróker de acciones de Estados Unidos. ¿Qué se podía confirmar en las páginas de los brókers revisadas el 6 y el 7 de diciembre de 2026?',
    options: [
      {
        id: 'a',
        text: 'Que Interactive Brokers acepta residentes de Costa Rica y que su API exige una cuenta IBKR Pro abierta y con fondos.',
      },
      {
        id: 'b',
        text: 'Que Alpaca abre cuentas reales a residentes de Costa Rica con solo un correo.',
      },
      {
        id: 'c',
        text: 'Que los puestos de bolsa costarricenses ofrecen una API para conectar bots a la Bolsa Nacional de Valores.',
      },
      {
        id: 'd',
        text: 'Que ningún bróker de Estados Unidos acepta residentes de Costa Rica.',
      },
    ],
    answer: 'a',
    explanation:
      'Interactive Brokers incluía a Costa Rica en su lista de países, y su API pide una cuenta IBKR Pro con fondos; hasta la cuenta de papel cuelga de esa cuenta real. Alpaca abre cuentas de papel a cualquiera con un correo, pero para la cuenta real su artículo solo decía que había que escribir a soporte. Una búsqueda del 7 de diciembre no encontró ningún puesto de bolsa con API para sus clientes.',
  },
  {
    id: 'control',
    prompt:
      'Un error hace que su bot repita la misma compra cada 10 segundos, porque no registra que ya compró. ¿Qué control lo frena en la primera repetición?',
    options: [
      { id: 'a', text: 'Una pérdida máxima del día.' },
      { id: 'b', text: 'El control de crédito del bróker.' },
      { id: 'c', text: 'Una posición máxima igual a la del plan.' },
      { id: 'd', text: 'Revisar los registros al cierre de la sesión.' },
    ],
    answer: 'c',
    explanation:
      'La posición máxima bloquea la segunda compra porque la posición ya llegó al plan. La pérdida máxima del día actúa cuando la pérdida ya se acumuló, el control de crédito del bróker solo rechaza órdenes cuando se acaba la plata de la cuenta, y revisar al cierre llega horas tarde. En Knight Capital, un error de ese tipo produjo 4 millones de ejecuciones en unos 45 minutos.',
  },
  {
    id: 'llave',
    prompt:
      '¿Qué llave de API le da al bot lo que necesita y le deja menos a quien se la robe?',
    options: [
      {
        id: 'a',
        text: 'Consultar, operar y retirar, sin restricción de IP, para que funcione desde cualquier lugar.',
      },
      {
        id: 'b',
        text: 'Solo consultar, para que el bot no pueda equivocarse.',
      },
      {
        id: 'c',
        text: 'Todos los permisos, guardada en un archivo de texto dentro del mismo servidor.',
      },
      {
        id: 'd',
        text: 'Consultar y operar, restringida a la IP de su servidor y con fecha de vencimiento.',
      },
    ],
    answer: 'd',
    explanation:
      'Un bot necesita leer y operar; retirar, no. Kraken recomienda dar a cada llave solo los permisos que necesita y guardarla en un administrador de contraseñas, nunca sin cifrar, y Binance exige restricción de IP para activar retiros. Con solo consultar, el bot no puede operar. Aun sin permiso de retiro, una llave filtrada sirve para operar en contra de su dueño: en 2022, según la prensa, un usuario de Binance contó que usaron su llave filtrada de 3Commas para comprar monedas poco negociadas y subirles el precio.',
  },
  {
    id: 'stop',
    prompt:
      'Su stop de venta está en $95. En una caída relámpago, el precio pasa de $95,20 a $91,00 sin operaciones en medio y luego rebota hasta $98. Si su stop-límite tiene el límite en $94,50, ¿qué pasa con cada orden?',
    options: [
      { id: 'a', text: 'Las dos órdenes venden a $95.' },
      {
        id: 'b',
        text: 'El stop a mercado vende cerca de $91,00, y el stop-límite espera y vende a $94,50 cuando el precio vuelve a subir.',
      },
      {
        id: 'c',
        text: 'El stop-límite vende a $91,00 y el stop a mercado no se ejecuta.',
      },
      {
        id: 'd',
        text: 'La bolsa anula la venta a $91,00 y se la paga a $95.',
      },
    ],
    answer: 'b',
    explanation:
      'Al tocarse el stop, la orden stop se convierte en orden a mercado y se ejecuta al primer precio disponible, aunque esté $4 más abajo. El stop-límite se convierte en orden límite: no vende por debajo de $94,50, así que espera. Aquí el precio volvió y se ejecutó; si la caída hubiera seguido, no habría vendido nunca. El stop a mercado asegura la salida y no el precio; el stop-límite asegura el precio y no la salida.',
  },
  {
    id: 'oferta',
    prompt:
      'Un vendedor dice estar inscrito ante la SUGEF, promete 10% al mes con un bot de divisas y paga bonos por cada persona que usted traiga. ¿Cómo se lee esa oferta?',
    options: [
      {
        id: 'a',
        text: 'Como una inversión protegida, porque la inscripción ante la SUGEF la respalda.',
      },
      {
        id: 'b',
        text: 'Como el patrón de Mirror Trading International, con un rendimiento fijo, un bot que nadie puede revisar y bonos por referidos; la inscripción es un control contra el lavado, no una garantía.',
      },
      {
        id: 'c',
        text: 'Como una oferta supervisada por la SUGEVAL, que responde por las pérdidas en divisas.',
      },
      {
        id: 'd',
        text: 'Como una oferta real, si el vendedor muestra saldos que crecen en MetaTrader.',
      },
    ],
    answer: 'b',
    explanation:
      'Mirror Trading International prometía al menos 10% al mes con un supuesto bot de divisas, pagaba bonos por referidos y mostraba saldos falsos en cuentas demo de MetaTrader; la CFTC lo llamó el mayor fraude con bitcoin de sus casos, con al menos 29 421 bitcoins. La inscripción ante la SUGEF que exige la Ley 10961 es un control contra el lavado de dinero y no protege contra pérdidas, y la SUGEVAL advirtió en 2018 que las inversiones en divisas quedan fuera de su supervisión.',
  },
]
