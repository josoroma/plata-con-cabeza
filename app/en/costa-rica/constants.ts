import type {
  BrokerEntry,
  CriterionFilter,
  DecisionQuestion,
  DomicileOption,
  EntityKind,
  EstateFieldId,
  EvidenceGroup,
  FundDomicile,
  FxFieldId,
  FxStart,
  GuaranteeFieldId,
  InvestmentOption,
  NetReturnFieldId,
  OriginFilter,
  ProductProfile,
  WireFieldId,
} from '@/app/(es)/costa-rica/types'
import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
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

export const SLUG = 'costa-rica'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'supervision', title: 'Who watches each product' },
  { id: 'menu-local', title: 'What you can buy without leaving the country' },
  { id: 'proteccion', title: 'What protects you if the institution fails' },
  {
    id: 'exterior',
    title: 'Who will open an account for you abroad, and what it costs',
  },
  { id: 'impuestos', title: 'What each country takes from your gains' },
  { id: 'moneda', title: 'The exchange rate is part of the result' },
  { id: 'comparacion', title: 'No route wins on everything' },
  { id: 'repaso', title: 'Review' },
]

/* Sources shared with other lessons come from SHARED_SOURCES_EN. */
export const SOURCES = {
  SUGEF_LISTA: {
    id: 'sugef-lista-entidades',
    short: 'SUGEF',
    title: 'Lista de entidades supervisadas por la SUGEF',
    publisher: 'Superintendencia General de Entidades Financieras',
    url: 'https://www.sugef.fi.cr/entidades_supervisadas/lista_entidades_supervisadas_por_SUGEF.aspx',
    published: '2026-10-08',
    accessed: '2026-12-06',
    note: 'Page with the list in dated PDFs; the most recent update is from October 8, 2026. The PDF could not be opened.',
  },
  SUGEF_INICIO: {
    id: 'sugef-inicio',
    short: 'SUGEF',
    title: 'Superintendencia General de Entidades Financieras',
    publisher: 'Superintendencia General de Entidades Financieras',
    url: 'https://www.sugef.fi.cr/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'It only showed registration under articles 15 and 15 bis of Ley 7786, with no list of virtual asset service providers.',
  },
  EF_SUGEF_2021: {
    id: 'el-financiero-sugef-alerta-2021',
    short: 'El Financiero',
    title: 'SUGEF alerta sobre engaños de personas o empresas…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/sugef-alerta-sobre-enganos-de-personas-o-empresas/W7B5SFIJMZDJXNPLFJNXIV2OIA/story/',
    published: '2021-06',
    accessed: '2026-12-06',
    note: 'SUGEF statement of June 17, 2021: who may take savings from the public, and what registration under articles 15 and 15 bis of Ley 7786 means.',
  },
  SUGEVAL_INICIO: {
    id: 'sugeval-inicio',
    short: 'SUGEVAL',
    title: 'Superintendencia General de Valores',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026. Links to the Registro Nacional de Valores e Intermediarios (RNVI).',
  },
  SUGEVAL_ALERTAS: SHARED_SOURCES_EN.SUGEVAL_ALERTAS_AL_INVERSIONISTA,
  SUPEN_INICIO: {
    id: 'supen-inicio',
    short: 'SUPEN',
    title: 'Superintendencia de Pensiones',
    publisher: 'Superintendencia de Pensiones',
    url: 'https://www.supen.fi.cr/',
    published: '2026-10-29',
    accessed: '2026-12-06',
    note: 'Page updated on October 29, 2026: the pension schemes and operators it supervises.',
  },
  SUGESE_INICIO: {
    id: 'sugese-inicio',
    short: 'SUGESE',
    title: 'Superintendencia General de Seguros',
    publisher: 'Superintendencia General de Seguros',
    url: 'https://www.sugese.fi.cr/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026: insurers, intermediaries, registered policies and a consumer alert.',
  },
  BCCR_TPM_2026_11: SHARED_SOURCES_EN.BCCR_TPM_2026_11,
  BCCR_IMCE_2026_10: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  BCCR_FGD: SHARED_SOURCES_EN.BCCR_FGD,
  EF_FGD_2024: SHARED_SOURCES_EN.EL_FINANCIERO_FGD_2024,
  OBSERVADOR_FGD_2021: SHARED_SOURCES_EN.EL_OBSERVADOR_FGD_2021,
  EF_FGD_2026: {
    id: 'el-financiero-fgd-2026-04',
    short: 'El Financiero',
    title: 'Fondo de Garantía de Depósitos tardaría 50 años en…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/fondo-de-garantia-de-depositos-tardaria-50-anos-en/6EUCEGFYFNAMNIMZBM2VANOYCI/story/',
    published: '2026-04-29',
    accessed: '2026-12-06',
    note: 'The fund’s assets at the end of 2025 and the legal target of 5% of guaranteed deposits.',
  },
  EF_COOPESERVIDORES_2024: SHARED_SOURCES_EN.EL_FINANCIERO_COOPESERVIDORES_2024,
  SEMANARIO_COOPESERVIDORES_2025:
    SHARED_SOURCES_EN.SEMANARIO_COOPESERVIDORES_2025,
  SEMANARIO_FGD_2024: {
    id: 'semanario-fgd-2024-10',
    short: 'Semanario Universidad',
    title:
      'Conassif evitó resolver proceso de quiebra en Coopeservidores y Desyfin…',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/conassif-evito-resolver-proceso-de-quiebra-en-coopeservidores-y-desyfin-y-con-ello-limito-uso-de-fondos-de-garantias/',
    published: '2024-10-23',
    accessed: '2026-12-06',
    note: 'FGD resources that went unused in the two resolutions.',
  },
  EF_DESYFIN_2025: SHARED_SOURCES_EN.EL_FINANCIERO_DESYFIN_2025,
  EF_CDP_COLONES_2026_08: SHARED_SOURCES_EN.EL_FINANCIERO_CDP_COLONES_2026_08,
  EF_CDP_DOLARES_2026_08: SHARED_SOURCES_EN.EL_FINANCIERO_CDP_DOLARES_2026_08,
  NACION_CDP_COLONES_2026_05: SHARED_SOURCES_EN.LA_NACION_CDP_COLONES_2026_05,
  BAC_CDP: SHARED_SOURCES_EN.BAC_CDP,
  SUGEVAL_EN_QUE_INVERTIR: SHARED_SOURCES_EN.SUGEVAL_EN_QUE_INVERTIR,
  CHACON_FONDOS: SHARED_SOURCES_EN.CHACON_FONDOS_CR_2026,
  POPULAR_SAFI_INFORME: SHARED_SOURCES_EN.POPULAR_SAFI_INFORME_2025_T4,
  EF_INMOBILIARIOS_2025: {
    id: 'el-financiero-fondos-inmobiliarios-2025-10',
    short: 'El Financiero',
    title: 'Quiere invertir en fondos inmobiliarios: estos son…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/quiere-invertir-en-fondos-inmobiliarios-estos-son/BVKDIZOPZJAG5NZIWLJLHUJ4BA/story/',
    published: '2025-10-14',
    accessed: '2026-12-06',
    note: 'Minimum amounts, 12-month cash yield and exit through the secondary market.',
  },
  NACION_BCR_SAFI_2026:
    SHARED_SOURCES_EN.NACION_BCR_SAFI_FONDO_INMOBILIARIO_2026_10_28,
  HACIENDA_TESORO_DIRECTO: SHARED_SOURCES_EN.HACIENDA_TESORO_DIRECTO,
  CENTRAL_DIRECTO_GUIA: SHARED_SOURCES_EN.BCCR_CENTRAL_DIRECTO_GUIA_2026,
  BNV_FAQ: SHARED_SOURCES_EN.BNV_PREGUNTAS_FRECUENTES,
  BNV_PUESTOS: {
    id: 'bnv-puestos-autorizados',
    short: 'BNV',
    title: 'Puestos autorizados',
    publisher: 'Bolsa Nacional de Valores',
    url: 'https://mabdigital.bolsacr.com/bolsa/puestos-autorizados',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Undated page (© 2026) listing 16 puestos de bolsa.',
  },
  EF_PUESTOS_2025: {
    id: 'el-financiero-puestos-de-bolsa-2025',
    short: 'El Financiero',
    title: 'Industria de puestos de bolsa: mayoría de…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/industria-de-puestos-de-bolsa-mayoria-de/72CKOC3V6FEZ7MWBCXOPCWRNDU/story',
    published: '2025-04-02',
    accessed: '2026-12-06',
    note: 'The puestos charge a commission on each purchase or sale; those commissions were 40.6% of the industry’s revenue in 2024.',
  },
  EF_APPS_2026_07: SHARED_SOURCES_EN.EL_FINANCIERO_APPS_PARA_INVERTIR_2026_07,
  NACION_ROP_2025: SHARED_SOURCES_EN.LA_NACION_ROP_2025_03,
  NACION_COMISION_ROP_2025: SHARED_SOURCES_EN.LA_NACION_COMISION_ROP_2025_11,
  EF_COMISIONES_PENSIONES_2024: {
    id: 'el-financiero-comisiones-pensiones-2024',
    short: 'El Financiero',
    title: 'FCL y ROP: cuánto le cobra su operadora de…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/fcl-y-rop-cuanto-le-cobra-su-operadora-de/RXUKSUJ5PZBA5FOTX67UZ3CK4A/story',
    published: '2024-07-06',
    accessed: '2026-12-06',
    note: 'FCL fee: 2% a year on the balance (1.97% at OPC CCSS).',
  },
  POPULAR_PENSIONES_2026_01:
    SHARED_SOURCES_EN.POPULAR_PENSIONES_COMPARATIVO_2026_01,
  BAC_PENSION_OBLIGATORIA: SHARED_SOURCES_EN.BAC_PENSION_OBLIGATORIA,
  BAC_PENSION_VOLUNTARIA: SHARED_SOURCES_EN.BAC_PENSION_VOLUNTARIA,
  TELETICA_PENSION_VOLUNTARIA_2026: {
    id: 'teletica-pension-voluntaria-2026',
    short: 'Teletica',
    title: 'Solo 5% de cotizantes de CCSS ahorra para pensión voluntaria…',
    publisher: 'Teletica',
    url: 'https://www.teletica.com/amp/calle-7/solo-5-de-cotizantes-de-ccss-ahorra-para-pension-voluntaria-vale-la-pena-hacerlo_412737',
    published: '2026-07-02',
    accessed: '2026-12-06',
    note: 'Contributions from ₡5,000 a month.',
  },
  IBKR_PAISES: SHARED_SOURCES_EN.IBKR_PAISES,
  IBKR_MINIMOS: SHARED_SOURCES_EN.IBKR_MINIMOS,
  IBKR_COMISIONES: SHARED_SOURCES_EN.IBKR_COMISIONES_ACCIONES,
  IBKR_COMISIONES_EUROPA: {
    id: 'ibkr-comisiones-acciones-europa',
    short: 'IBKR, Europe',
    title: 'Commissions: stocks, ETFs and warrants, Europe',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php?region=europe',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Only the rows for Austria, Belgium and the Baltic exchanges were read.',
  },
  IBKR_CAMBIO_DE_MONEDA: {
    id: 'ibkr-comisiones-cambio-de-moneda',
    short: 'IBKR, currency',
    title: 'Commissions: spot currencies',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-spot-currencies.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  IBKR_OTROS_CARGOS: {
    id: 'ibkr-otros-cargos',
    short: 'IBKR, fees',
    title: 'Other fees',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/other-fees.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Two free withdrawals per calendar month; after that, 10 dollars per dollar wire.',
  },
  IBKR_PRIIPS: SHARED_SOURCES_EN.IBKR_PRIIPS,
  HAPI_COMISIONES: SHARED_SOURCES_EN.HAPI_COMISIONES,
  SCHWAB_APERTURA: SHARED_SOURCES_EN.SCHWAB_INTERNACIONAL_APERTURA,
  SCHWAB_CUENTA: {
    id: 'schwab-internacional-cuenta',
    short: 'Schwab',
    title: 'Schwab One International: brokerage account',
    publisher: 'Charles Schwab',
    url: 'https://international.schwab.com/us-investing-brokerage-account',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Minimum deposit, commissions, outgoing wire fee and SEC registration. Descriptive title.',
  },
  ETORO_ENTIDADES: {
    id: 'etoro-entidades',
    short: 'eToro',
    title: 'eToro entities and their regulation',
    publisher: 'eToro',
    url: 'https://www.etoro.com/customer-service/regulation-license/entities/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Five entities; the one in Seychelles offers no compensation fund. The page does not say which countries each one serves. Descriptive title.',
  },
  XTB_PAISES: SHARED_SOURCES_EN.XTB_PAISES,
  FIRSTRADE_PAISES: {
    id: 'firstrade-cuenta-internacional',
    short: 'Firstrade',
    title: 'What do I need to open an international account?',
    publisher: 'Firstrade',
    url: 'https://help.firstrade.info/en/articles/9268315-what-do-i-need-to-open-an-international-account',
    published: '2026-05-07',
    accessed: '2026-12-06',
    note: 'List of 27 accepted countries and regions.',
  },
  VANGUARD_APERTURA: {
    id: 'vanguard-apertura-de-cuenta',
    short: 'Vanguard',
    title: 'How to open an account',
    publisher: 'Vanguard',
    url: 'https://investor.vanguard.com/investor-resources-education/how-to-open-account',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  ROBINHOOD_REQUISITOS: {
    id: 'robinhood-requisitos',
    short: 'Robinhood',
    title: 'What you need to get started',
    publisher: 'Robinhood',
    url: 'https://robinhood.com/us/en/support/articles/what-you-need-to-get-started/?region=US',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  SIPC: SHARED_SOURCES_EN.SIPC_QUE_PROTEGE,
  WISE_BNCR: SHARED_SOURCES_EN.WISE_TRANSFERENCIAS_BNCR,
  BAC_RECIBIR: {
    id: 'bac-transferencias-recibir',
    short: 'BAC',
    title: 'Recibir transferencias internacionales',
    publisher: 'BAC Credomatic',
    url: 'https://ayuda.baccredomatic.com/transferencias_bancarias/recibir_dinero/recibir-transferencias-internacionales?country=es-cr',
    published: '2026-11-19',
    accessed: '2026-12-06',
    note: 'Help centre; page updated on November 19, 2026.',
  },
  BAC_ENVIAR: {
    id: 'bac-transferencias-enviar',
    short: 'BAC',
    title: 'Hacer transferencias internacionales',
    publisher: 'BAC Credomatic',
    url: 'https://ayuda.baccredomatic.com/transferencias_bancarias/enviar_dinero/hacer-transferencias-internacionales?country=es-cr',
    published: '2026-11-19',
    accessed: '2026-12-06',
    note: 'Help centre; page updated on November 19, 2026. It does not show the amount of the fee.',
  },
  LEY_9635: SHARED_SOURCES_EN.LEY_9635,
  LEY_10381: SHARED_SOURCES_EN.LEY_10381,
  ECIJA_TERRITORIALIDAD: {
    id: 'delfino-territorialidad-2024-02',
    short: 'Delfino.cr',
    title: 'Principio de territorialidad tributario en Costa Rica',
    publisher: 'Delfino.cr (column by Mariela Hernández, ECIJA)',
    url: 'https://delfino.cr/2024/02/principio-de-territorialidad-tributario-en-costa-rica',
    published: '2024-02-22',
    accessed: '2026-12-06',
    note: 'Opinion column on how Tributación read territoriality before Ley 10381.',
  },
  KPMG_25796: SHARED_SOURCES_EN.KPMG_EXPEDIENTE_25796,
  NACION_RENTAS_PASIVAS: SHARED_SOURCES_EN.NACION_RENTAS_PASIVAS_2026,
  DELFINO_25796: SHARED_SOURCES_EN.DELFINO_EXPEDIENTE_25796,
  IRS_TRATADOS: SHARED_SOURCES_EN.IRS_TRATADOS_DE_RENTA,
  IRS_NO_RESIDENTES: SHARED_SOURCES_EN.IRS_NO_RESIDENTES,
  IRS_PUB_515: SHARED_SOURCES_EN.IRS_PUBLICACION_515,
  IRS_INTERESES: SHARED_SOURCES_EN.IRS_INTERESES_EXENTOS_NO_RESIDENTES,
  IRS_GANANCIAS: {
    id: 'irs-ganancias-no-residentes',
    short: 'IRS, capital gains',
    title:
      'The taxation of capital gains of nonresident alien students, scholars and employees of foreign governments',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/the-taxation-of-capital-gains-of-nonresident-alien-students-scholars-and-employees-of-foreign-governments',
    published: '2026-07-23',
    accessed: '2026-12-06',
    note: 'Written for students and scholars, but it states the general 183-day rule.',
  },
  IRS_SUCESIONES: SHARED_SOURCES_EN.IRS_SUCESIONES_NO_RESIDENTES,
  IRS_706_NA: SHARED_SOURCES_EN.IRS_FORMULARIO_706_NA,
  USC_2001: SHARED_SOURCES_EN.USC_26_2001,
  USC_2104: SHARED_SOURCES_EN.USC_26_2104,
  USC_2105: {
    id: 'usc-26-2105',
    short: '26 USC 2105',
    title: '26 U.S. Code § 2105: Property without the United States',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2105',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Current text: bank deposits and portfolio interest debt do not count as property situated in the United States.',
  },
  TAXES_FOR_EXPATS: SHARED_SOURCES_EN.TAXES_FOR_EXPATS_IMPUESTO_SUCESORIO,
  SSGA_UCITS: SHARED_SOURCES_EN.SSGA_ETF_EEUU_O_UCITS,
  EF_TIPO_DE_CAMBIO_2022: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2022,
  EF_TIPO_DE_CAMBIO_2023: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2023,
  DELFINO_TIPO_DE_CAMBIO_2018: SHARED_SOURCES_EN.DELFINO_TIPO_DE_CAMBIO_2018,
  NACION_DOLAR_2026_02: SHARED_SOURCES_EN.LA_NACION_DOLAR_2026_02_26,
  OBSERVADOR_DOLAR_2026_12: SHARED_SOURCES_EN.EL_OBSERVADOR_DOLAR_2026_12_02,
  NACION_TIPO_DE_CAMBIO_2026_12:
    SHARED_SOURCES_EN.LA_NACION_TIPO_DE_CAMBIO_2026_12_05,
  CONSORTIUM_10961: SHARED_SOURCES_EN.CONSORTIUM_LEY_10961,
  LEXLATIN_10961: SHARED_SOURCES_EN.LEXLATIN_LEY_10961,
  DELFINO_CRIPTO_2026: SHARED_SOURCES_EN.DELFINO_LEY_CRIPTOACTIVOS,
} satisfies Record<string, Source>

/* Terms shared with other lessons come from SHARED_TERMS_EN. */
export const TERMS = {
  SUPERINTENDENCIA: {
    id: 'superintendencia',
    term: 'Superintendency',
    definition:
      'A body that supervises one financial sector. Costa Rica has four: SUGEF (banks, finance companies, cooperatives and mutuales), SUGEVAL (securities and funds), SUPEN (pensions) and SUGESE (insurance).',
  },
  CONASSIF: {
    id: 'conassif',
    term: 'CONASSIF',
    definition:
      'Consejo Nacional de Supervisión del Sistema Financiero, the national council that oversees the financial system. It directs the four superintendencies, approves their regulations and orders the intervention of an institution.',
  },
  CDP: SHARED_TERMS_EN.CDP,
  RETENCION_EN_LA_FUENTE: SHARED_TERMS_EN.RETENCION_EN_LA_FUENTE,
  SAFI: {
    id: 'safi',
    term: 'SAFI',
    definition:
      'Sociedad administradora de fondos de inversión, an investment fund management company: the firm registered with SUGEVAL that runs the funds and charges a fee for managing them.',
  },
  FONDO_DE_MERCADO_DE_DINERO: SHARED_TERMS_EN.FONDO_DE_MERCADO_DE_DINERO,
  FONDO_CERRADO: {
    id: 'fondo-cerrado',
    term: 'Closed-end fund',
    definition:
      'An investment fund that does not buy back its units. To get out you have to sell them on the exchange to another investor, at the price that investor offers.',
  },
  TESORO_DIRECTO: {
    id: 'tesoro-directo',
    term: 'Tesoro Directo',
    definition:
      'The Ministerio de Hacienda’s channel for an individual to invest in government debt without an intermediary, through Central Directo, the Central Bank’s platform.',
  },
  PUESTO_DE_BOLSA: SHARED_TERMS_EN.PUESTO_DE_BOLSA,
  CAPITAL_SOCIAL: {
    id: 'capital-social',
    term: 'Member share capital (capital social)',
    definition:
      'A member’s contribution to their cooperative. It is not a deposit: the FGD does not cover it, and if the cooperative fails it is paid last.',
  },
  ROP: SHARED_TERMS_EN.ROP,
  FCL: SHARED_TERMS_EN.FCL,
  FGD: SHARED_TERMS_EN.FGD,
  GARANTIA_DEL_ESTADO: {
    id: 'garantia-del-estado',
    term: 'State guarantee',
    definition:
      'The State’s legal backing for deposits at the state commercial banks, BCR and Banco Nacional, on top of the FGD.',
  },
  SIPC: {
    id: 'sipc',
    term: 'SIPC',
    definition:
      'Securities Investor Protection Corporation: if a US broker fails and customers’ securities or cash are missing, it replaces them up to a cap. It does not cover market losses.',
  },
  TRANSFERENCIA_INTERNACIONAL: {
    id: 'transferencia-internacional',
    term: 'International wire transfer',
    definition:
      'Money sent between banks in different countries, usually over the SWIFT network. The sending bank, the intermediary banks and the receiving bank can all charge for it.',
  },
  RENTA_DE_FUENTE_EXTRANJERA: {
    id: 'renta-de-fuente-extranjera',
    term: 'Foreign-source income',
    definition:
      'Income generated outside the country’s territory, such as a dividend from a foreign company or the interest on a bond issued abroad.',
  },
  RETENCION_SOBRE_DIVIDENDOS: SHARED_TERMS_EN.RETENCION_SOBRE_DIVIDENDOS,
  W_8BEN: SHARED_TERMS_EN.W_8BEN,
  IMPUESTO_SUCESORIO: SHARED_TERMS_EN.IMPUESTO_SUCESORIO,
  UCITS: SHARED_TERMS_EN.UCITS,
  TIPO_DE_CAMBIO: SHARED_TERMS_EN.TIPO_DE_CAMBIO,
  MONEX: SHARED_TERMS_EN.MONEX,
  PSAV: SHARED_TERMS_EN.PSAV,
  TPM: SHARED_TERMS_EN.TPM,
  BONO: SHARED_TERMS_EN.BONO,
  LIQUIDEZ: SHARED_TERMS_EN.LIQUIDEZ,
  RIESGO_DE_CONTRAPARTE: SHARED_TERMS_EN.RIESGO_DE_CONTRAPARTE,
  ETF: SHARED_TERMS_EN.ETF,
  DOMICILIO_DEL_FONDO: SHARED_TERMS_EN.DOMICILIO_DEL_FONDO,
  GASTOS_CORRIENTES: SHARED_TERMS_EN.GASTOS_CORRIENTES,
  DIFERENCIAL_DE_COMPRA_Y_VENTA: SHARED_TERMS_EN.DIFERENCIAL_DE_COMPRA_Y_VENTA,
} satisfies Record<string, GlossaryTerm>

/* ── regulator explorer ── */

export const PRODUCTS: ProductProfile[] = [
  {
    id: 'cdp',
    name: 'CDP',
    supervisor: 'SUGEF',
    scope:
      'It supervises public and private banks, finance companies, savings and credit cooperatives and mutuales: according to SUGEF (June 17, 2021), the only institutions authorised to take savings from the public, along with those created by special law.',
    protection:
      'The FGD covers up to ₡6,000,000 of principal per person per institution, without interest. At BCR and Banco Nacional (the two state commercial banks) the State guarantee is added. Mutuales are outside the FGD.',
    verify:
      'SUGEF’s list of supervised institutions, published in dated PDFs (the most recent update is from October 8, 2026), and the list of institutions that pay into the FGD on the Central Bank’s website.',
    verifyLabel: 'SUGEF’s list of institutions',
    verifyUrl:
      'https://www.sugef.fi.cr/entidades_supervisadas/lista_entidades_supervisadas_por_SUGEF.aspx',
    caution:
      'Being registered with SUGEF under article 15 of Ley 7786 is an anti-money-laundering registration: it does not authorise taking savings and gives no FGD coverage.',
    sources: [
      SOURCES.EF_SUGEF_2021,
      SOURCES.SUGEF_LISTA,
      SOURCES.BCCR_FGD,
      SOURCES.EF_FGD_2024,
    ],
  },
  {
    id: 'fondo',
    name: 'Investment fund',
    supervisor: 'SUGEVAL',
    scope:
      'It keeps the Registro Nacional de Valores e Intermediarios (RNVI), where the fund management companies (SAFI), their funds and the foreign funds registered for sale in the country must appear.',
    protection:
      'The FGD does not cover investment funds. A unit rises or falls with the portfolio; in a money market fund, redemption takes two days at most.',
    verify:
      'SUGEVAL’s RNVI, with lists of SAFI, local funds and registered foreign funds.',
    verifyLabel: 'SAFI registered in the RNVI',
    verifyUrl:
      'https://serviciosexternos.sugeval.fi.cr/RNVIWeb/Participantes/SAFI',
    caution:
      'A real estate fund is closed-end: to get out you have to sell the unit on the exchange. In October 2026, units of BCR SAFI’s real estate fund traded at less than half their book value.',
    sources: [
      SOURCES.SUGEVAL_INICIO,
      SOURCES.OBSERVADOR_FGD_2021,
      SOURCES.SUGEVAL_EN_QUE_INVERTIR,
      SOURCES.NACION_BCR_SAFI_2026,
    ],
  },
  {
    id: 'accion-bnv',
    name: 'Share or bond on the BNV',
    supervisor: 'SUGEVAL',
    scope:
      'An entity that is not in the RNVI has no authorisation to offer securities or brokerage services in Costa Rica. The puestos de bolsa you buy through on the Bolsa Nacional de Valores must be listed there.',
    protection:
      'No insurance covers a fall in price, and the FGD does not cover securities.',
    verify:
      'The RNVI’s list of puestos de bolsa and the BNV’s list of authorised puestos, which had 16 in December 2026.',
    verifyLabel: 'Puestos de bolsa in the RNVI',
    verifyUrl:
      'https://serviciosexternos.sugeval.fi.cr/RNVIWeb/Participantes/PuestosBolsa',
    caution:
      'In September 2026, 92.8% of what traded on the BNV was public debt, and shares added up to about ₡20 million for the whole month: selling a local share can take time.',
    sources: [
      SOURCES.SUGEVAL_ALERTAS,
      SOURCES.OBSERVADOR_FGD_2021,
      SOURCES.BNV_PUESTOS,
      SOURCES.BCCR_IMCE_2026_10,
    ],
  },
  {
    id: 'pension',
    name: 'Supplementary pension',
    supervisor: 'SUPEN',
    scope:
      'It supervises the supplementary pension operators and the schemes: the basic one, the ROP, the voluntary one and the FCL.',
    protection:
      'There is no deposit insurance for pensions. Each member has an individual account whose balance changes with the portfolio’s returns.',
    verify:
      'SUPEN’s website, with statistics by operator, and your operator’s account statement.',
    verifyLabel: 'SUPEN’s website',
    verifyUrl: 'https://www.supen.fi.cr/',
    caution:
      'The ROP is paid in monthly instalments on retirement, not as a lump sum.',
    sources: [SOURCES.SUPEN_INICIO, SOURCES.NACION_ROP_2025],
  },
  {
    id: 'seguro',
    name: 'Insurance with savings',
    supervisor: 'SUGESE',
    scope:
      'It supervises insurers and those who sell insurance: agents, brokers and their firms.',
    protection:
      'Whatever the policy says, backed by the insurer’s solvency. The FGD only covers deposits at the institutions on its list.',
    verify:
      'The Mercado de Seguros section (authorised insurers and intermediaries) and the Pólizas Registradas section (registered policies) on SUGESE’s website.',
    verifyLabel: 'SUGESE’s website',
    verifyUrl: 'https://www.sugese.fi.cr/',
    caution:
      'In late 2026, SUGESE was warning about emails that used its name to ask for payments.',
    sources: [SOURCES.SUGESE_INICIO, SOURCES.BCCR_FGD],
  },
  {
    id: 'broker-extranjero',
    name: 'Foreign broker',
    supervisor: 'Its home country’s regulators',
    scope:
      'A foreign platform that is not in the RNVI has no SUGEVAL authorisation to offer securities in the country; it is supervised by the regulators where it operates. Schwab, for example, says it is registered with the SEC and in no other jurisdiction.',
    protection:
      'SIPC covers up to $500,000 per customer, of which $250,000 can be cash, if a US broker fails and assets are missing. It does not require living in the United States, and it does not cover market losses.',
    verify:
      'The platform’s legal page: which entity opens your account, in which country it is regulated and whether it is a SIPC member.',
    verifyLabel: 'What SIPC covers',
    verifyUrl: 'https://www.sipc.org/for-investors/what-sipc-protects',
    caution:
      'If the account is opened by an entity in another country, SIPC does not apply: eToro’s entity in Seychelles offers no compensation fund at all.',
    sources: [
      SOURCES.SUGEVAL_ALERTAS,
      SOURCES.SCHWAB_CUENTA,
      SOURCES.SIPC,
      SOURCES.ETORO_ENTIDADES,
    ],
  },
  {
    id: 'exchange-cripto',
    name: 'Crypto exchange',
    supervisor: 'SUGEF, anti-laundering only',
    scope:
      'Ley 10961, in force since September 19, 2026, requires virtual asset service providers to register with SUGEF. Registration is not an authorisation to operate.',
    protection:
      'None: there is no deposit insurance or compensation fund, and SIPC does not cover digital assets that are not securities.',
    verify:
      'SUGEF’s register. As of December 6, 2026, its website only showed registration under articles 15 and 15 bis, with no list of virtual asset service providers.',
    verifyLabel: 'SUGEF’s website',
    verifyUrl: 'https://www.sugef.fi.cr/',
    caution:
      'Banks and other regulated institutions may not keep business relationships with unregistered providers, and registration gives no right to open bank accounts.',
    sources: [
      SOURCES.CONSORTIUM_10961,
      SOURCES.DELFINO_CRIPTO_2026,
      SOURCES.LEXLATIN_10961,
      SOURCES.SIPC,
      SOURCES.SUGEF_INICIO,
    ],
  },
]

/* ── deposit guarantee checker ── */

export const ENTITY_KINDS: ChoiceOption<EntityKind>[] = [
  { value: 'fgd', label: 'FGD only' },
  { value: 'estatal', label: 'BCR or Banco Nacional' },
  { value: 'fuera', label: 'No coverage' },
]

export const GUARANTEE_FIELDS: SliderDefinition<GuaranteeFieldId>[] = [
  {
    id: 'amount',
    label: 'Principal deposited',
    min: 1_000_000,
    max: 60_000_000,
    step: 500_000,
    initial: 20_000_000,
    format: 'colones',
  },
  {
    id: 'entities',
    label: 'Institutions you split it across',
    min: 1,
    max: 6,
    step: 1,
    initial: 1,
    format: 'number',
  },
  {
    id: 'recovery',
    label: 'Assumed recovery of the excess',
    min: 0,
    max: 1,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

/* ── the real-estate fund case ── */

export const REAL_ESTATE_DATA: ChartDatum[] = [
  { punto: 'Book, before', valor: 1008 },
  { punto: 'Book, after', valor: 1221 },
  { punto: 'Market price', valor: 600 },
]

export const REAL_ESTATE_SERIES: ChartSeries[] = [
  { key: 'valor', label: 'Dollars per unit', color: 'signal' },
]

/* ── brokers and evidence (pages read on December 6, 2026) ── */

export const EVIDENCE_GROUPS: EvidenceGroup[] = [
  {
    id: 'confirmado',
    label: 'Confirmed',
    description: 'The platform itself says so on its website.',
  },
  {
    id: 'probable',
    label: 'Likely',
    description:
      'There is a sign on the platform’s website, but no confirmation.',
  },
  {
    id: 'sin-confirmar',
    label: 'Unconfirmed',
    description: 'No official page settled it.',
  },
  {
    id: 'no',
    label: 'No',
    description: 'The platform excludes residents of Costa Rica.',
  },
]

export const BROKERS: BrokerEntry[] = [
  {
    id: 'ibkr',
    name: 'Interactive Brokers',
    evidence: 'confirmado',
    basis:
      'Costa Rica appears on Interactive Brokers LLC’s list of available countries and territories.',
    terms:
      'Minimum of $0. US stocks and ETFs on the IBKR Pro fixed plan: $0.005 per share, with a minimum of $1 and a maximum of 1% of the order value. The IBKR Lite plan is only for US residents. Two free withdrawals a month; after that, $10 per dollar wire.',
    sources: [
      SOURCES.IBKR_PAISES,
      SOURCES.IBKR_MINIMOS,
      SOURCES.IBKR_COMISIONES,
      SOURCES.IBKR_OTROS_CARGOS,
    ],
  },
  {
    id: 'hapi',
    name: 'Hapi',
    evidence: 'confirmado',
    basis:
      'Its fee table includes a deposit method of its own for Costa Rica: SafetyPay with Banco Nacional.',
    terms:
      'A $0 commission and a clearing fee per order of $0.10 on whole shares and $0.15 on fractional ones. Deposit by SafetyPay: 1.55% (minimum $2.99). Withdrawal by international wire: $20, with a minimum withdrawal of $25.',
    sources: [SOURCES.HAPI_COMISIONES],
  },
  {
    id: 'schwab',
    name: 'Charles Schwab, international account',
    evidence: 'probable',
    basis:
      'Costa Rica is in the application’s country selector, but that selector also shows Cuba, Iran and North Korea, so it does not prove that the account will be approved.',
    terms:
      'Minimum deposit of $0, online listed stocks at $0 and $25 for each outgoing wire.',
    sources: [SOURCES.SCHWAB_APERTURA, SOURCES.SCHWAB_CUENTA],
  },
  {
    id: 'etoro',
    name: 'eToro',
    evidence: 'sin-confirmar',
    basis:
      'Its entities page does not say which countries each one serves, and no official list of countries was found.',
    terms: 'Its Seychelles entity offers no compensation fund.',
    sources: [SOURCES.ETORO_ENTIDADES],
  },
  {
    id: 'xtb',
    name: 'XTB',
    evidence: 'no',
    basis:
      'Since March 2026, its international entity only opens accounts for residents of 16 countries, and Costa Rica is not among them. Existing clients keep the service.',
    sources: [SOURCES.XTB_PAISES],
  },
  {
    id: 'firstrade',
    name: 'Firstrade',
    evidence: 'no',
    basis:
      'Its list of 27 accepted countries and regions (May 7, 2026) includes Mexico, not Costa Rica.',
    sources: [SOURCES.FIRSTRADE_PAISES],
  },
  {
    id: 'vanguard',
    name: 'Vanguard, United States',
    evidence: 'no',
    basis:
      'It requires being a US citizen or permanent resident, with a mailing address there.',
    sources: [SOURCES.VANGUARD_APERTURA],
  },
  {
    id: 'robinhood',
    name: 'Robinhood',
    evidence: 'no',
    basis:
      'It requires a US Social Security number and a residential address in the United States, Puerto Rico or the US Virgin Islands.',
    sources: [SOURCES.ROBINHOOD_REQUISITOS],
  },
]

/* ── wire costs ── */

export const WIRE_FIELDS: SliderDefinition<WireFieldId>[] = [
  {
    id: 'yearly',
    label: 'Amount you send per year',
    min: 500,
    max: 30_000,
    step: 500,
    initial: 6_000,
    format: 'dollars',
  },
  {
    id: 'transfers',
    label: 'Transfers per year',
    min: 1,
    max: 24,
    step: 1,
    initial: 12,
    format: 'number',
  },
]

export const WIRE_SERIES: ChartSeries[] = [
  { key: 'costo', label: 'Fees for the year', color: 'bear' },
]

/* ── US estate tax for a non-resident non-citizen ── */

export const ESTATE_FIELDS: SliderDefinition<EstateFieldId>[] = [
  {
    id: 'balance',
    label: 'Balance in the ETF',
    min: 0,
    max: 1_000_000,
    step: 10_000,
    initial: 200_000,
    format: 'dollars',
  },
]

export const ESTATE_DOMICILES: ChoiceOption<FundDomicile>[] = [
  { value: 'eeuu', label: 'Domiciled in the US' },
  { value: 'irlanda', label: 'Domiciled in Ireland' },
]

export const ESTATE_SERIES: ChartSeries[] = [
  { key: 'eeuu', label: 'ETF domiciled in the US', color: 'bear' },
  { key: 'irlanda', label: 'ETF domiciled in Ireland', color: 'bull' },
]

/* ── taxes side by side (law in force on December 6, 2026) ── */

export const TAX_COLUMNS: CompareColumn[] = [
  { id: 'cr', label: 'Costa Rica' },
  { id: 'eeuu', label: 'United States, for a non-resident' },
]

export const TAX_ROWS: CompareRow[] = [
  {
    id: 'intereses-locales',
    label: 'Interest on CDPs, bonds and Tesoro Directo',
    cells: {
      cr: '15%, withheld by the payer as a final tax. Ley 9635 set a lower transitional rate for securities issued by Banco Popular and by cooperatives.',
      eeuu: 'Not applicable.',
    },
  },
  {
    id: 'ahorro-cooperativa',
    label: 'Members’ savings in cooperatives',
    cells: {
      cr: 'Exempt up to half a salario base (the legal reference wage) a year; 8% on the excess.',
      eeuu: 'Not applicable.',
    },
  },
  {
    id: 'cuentas',
    label: 'Savings and current accounts',
    cells: { cr: 'Interest exempt.', eeuu: 'Not applicable.' },
  },
  {
    id: 'fondo-local',
    label: 'Local investment fund',
    cells: {
      cr: 'The fund pays the tax; the investor is exempt on that part.',
      eeuu: 'Not applicable.',
    },
  },
  {
    id: 'ganancia-local',
    label: 'Gain on selling Costa Rican securities',
    cells: {
      cr: '15% on the gain. Losses can only be offset against capital gains.',
      eeuu: 'Not applicable.',
    },
  },
  {
    id: 'dividendos-eeuu',
    label: 'Dividends from US stocks or ETFs',
    cells: {
      cr: 'Not taxed: they are foreign-source income (Ley 10381).',
      eeuu: '30% withheld; there is no treaty with Costa Rica.',
    },
  },
  {
    id: 'ucits',
    label: 'US dividends inside an Irish ETF',
    cells: {
      cr: 'Not taxed, for the same reason.',
      eeuu: '15% withheld inside the fund; nothing from the investor.',
    },
  },
  {
    id: 'intereses-eeuu',
    label: 'Interest on US deposits and registered bonds',
    cells: {
      cr: 'Not taxed.',
      eeuu: 'Exempt with Form W-8BEN.',
    },
  },
  {
    id: 'ganancia-exterior',
    label: 'Gain on selling securities abroad',
    cells: {
      cr: 'Not taxed.',
      eeuu: 'Not taxed if you spend fewer than 183 days a year in the US.',
    },
  },
  {
    id: 'herencia',
    label: 'US stocks and ETFs at death',
    cells: {
      cr: 'Not applicable.',
      eeuu: 'Estate tax of 18% to 40%, with a credit that exempts the first $60,000.',
    },
  },
  {
    id: 'pension-voluntaria',
    label: 'Voluntary pension',
    cells: {
      cr: 'Contributions deductible up to 10% of gross income; returns and benefits exempt.',
      eeuu: 'Not applicable.',
    },
  },
]

export const TAX_TABLE_SOURCES: Source[] = [
  SOURCES.LEY_9635,
  SOURCES.LEY_10381,
  SOURCES.KPMG_25796,
  SOURCES.DELFINO_25796,
  SOURCES.IRS_TRATADOS,
  SOURCES.IRS_NO_RESIDENTES,
  SOURCES.SSGA_UCITS,
  SOURCES.IRS_INTERESES,
  SOURCES.IRS_GANANCIAS,
  SOURCES.IRS_SUCESIONES,
  SOURCES.USC_2001,
  SOURCES.BAC_PENSION_VOLUNTARIA,
]

/* ── currency lab ── */

/** MONEX weighted averages on dates the sources confirm. */
export const FX_STARTS: FxStart[] = [
  {
    value: 'jun-2022',
    label: 'Jun 2022',
    rate: 696.76,
    date: 'on June 21, 2022',
  },
  {
    value: 'dic-2022',
    label: 'Dec 2022',
    rate: 597.34,
    date: 'at the close of 2022',
  },
  {
    value: 'dic-2023',
    label: 'Dec 2023',
    rate: 523.46,
    date: 'at the close of 2023',
  },
  {
    value: 'ene-2026',
    label: 'Jan 2026',
    rate: 497.07,
    date: 'on January 2, 2026',
  },
]

/** The bar for the rate the reader picks for selling. */
export const FX_SALE_LABEL = 'At sale'

export const FX_FIELDS: SliderDefinition<FxFieldId>[] = [
  {
    id: 'endRate',
    label: 'Exchange rate when selling (₡ per dollar)',
    min: 400,
    max: 720,
    step: 1,
    initial: 442.68,
    format: 'price',
  },
  {
    id: 'dollarReturn',
    label: 'Dollar return over the period (assumption)',
    min: -0.3,
    max: 0.6,
    step: 0.01,
    initial: 0.15,
    format: 'signed-percent',
  },
]

export const FX_SERIES: ChartSeries[] = [
  { key: 'tipo', label: 'Colones per dollar', color: 'signal' },
]

/* ── the filterable comparison ── */

export const CRITERIA: CompareColumn[] = [
  { id: 'costos', label: 'Costs' },
  { id: 'impuestos', label: 'Taxes' },
  { id: 'regulacion', label: 'Regulation and protection' },
  { id: 'acceso', label: 'Access and exit' },
  { id: 'minimos', label: 'Minimums' },
  { id: 'moneda', label: 'Currency' },
]

export const CRITERION_FILTERS: ChoiceOption<CriterionFilter>[] = [
  { value: 'costos', label: 'Costs' },
  { value: 'impuestos', label: 'Taxes' },
  { value: 'regulacion', label: 'Regulation' },
  { value: 'acceso', label: 'Access' },
  { value: 'minimos', label: 'Minimums' },
  { value: 'moneda', label: 'Currency' },
  { value: 'todos', label: 'All' },
]

export const ORIGIN_FILTERS: ChoiceOption<OriginFilter>[] = [
  { value: 'todas', label: 'All' },
  { value: 'local', label: 'In Costa Rica' },
  { value: 'exterior', label: 'Abroad' },
]

/** How the table caption names each origin filter. */
export const ORIGIN_TEXT: Record<OriginFilter, string> = {
  todas: 'in Costa Rica and abroad',
  local: 'in Costa Rica',
  exterior: 'abroad',
}

export const INVESTMENT_OPTIONS: InvestmentOption[] = [
  {
    id: 'cdp-colones',
    label: 'CDP in colones',
    origin: 'local',
    cells: {
      costos:
        'No separate fee: the cost is built into the rate. Gross 12-month average: 5.7% in September 2026.',
      impuestos:
        '15% of the interest, withheld by the institution. Ley 9635 set a lower transitional rate for securities issued by Banco Popular and by cooperatives.',
      regulacion:
        'SUGEF. FGD up to ₡6,000,000 per person per institution, except at mutuales; State guarantee at BCR and Banco Nacional.',
      acceso:
        'Online or at a branch. Getting out early depends on the institution: some charge a penalty and others do not allow it.',
      minimos: 'From ₡10,000 (Banco Popular) to ₡250,000 (BAC), August 2026.',
      moneda: 'Colones: no exchange rate risk if your expenses are in colones.',
    },
  },
  {
    id: 'cdp-dolares',
    label: 'CDP in dollars',
    origin: 'local',
    cells: {
      costos:
        'No separate fee. Gross 12-month average in September 2026: 4.7%; 4.1% at state banks and 5.0% at private ones.',
      impuestos: '15% of the interest, withheld by the institution.',
      regulacion:
        'SUGEF. FGD up to ₡6,000,000 per person per institution, except at mutuales; State guarantee at BCR and Banco Nacional.',
      acceso:
        'Online or at a branch. Getting out early depends on the institution: some charge a penalty and others do not allow it.',
      minimos:
        'From $100 at Banco Nacional, BCR and several cooperatives (August 2026). At BAC, $2,500 according to that survey and $1,500 according to the bank’s page.',
      moneda:
        'Dollars: if you spend in colones, the exchange rate is part of the result.',
    },
  },
  {
    id: 'fondo-mercado-de-dinero',
    label: 'Money market fund',
    origin: 'local',
    cells: {
      costos:
        'Management fee of 0.75% a year in Popular SAFI’s dollar fund and in the industry average (December 31, 2025).',
      impuestos: 'The fund pays the tax; the investor is exempt on that part.',
      regulacion: 'SUGEVAL. The FGD does not cover funds.',
      acceso: 'Redemption in two days at most.',
      minimos:
        'About ₡5,000 or $10 according to the BNV; from $1 or ₡1 in the avit app (July 2026).',
      moneda: 'There are funds in colones and in dollars.',
    },
  },
  {
    id: 'fondo-inmobiliario',
    label: 'Real estate fund',
    origin: 'local',
    cells: {
      costos:
        'The cost of getting out is the discount: in October 2026, a BCR SAFI unit was worth $1,221 on the books and traded at $600.',
      impuestos: 'The fund pays the tax; the investor is exempt on that part.',
      regulacion: 'SUGEVAL. No FGD.',
      acceso:
        'Closed-end fund: to get out you have to sell on the BNV through a puesto de bolsa, at the market price.',
      minimos:
        '$1,000 if it holds property in Costa Rica and $5,000 if it holds property abroad (October 2025).',
      moneda: 'Dollars in the cases cited.',
    },
  },
  {
    id: 'tesoro-directo',
    label: 'Tesoro Directo',
    origin: 'local',
    cells: {
      costos:
        'No fee. Average gross rates for one to three years in August 2026: 5.63% in colones and 5.21% in dollars.',
      impuestos: '15% withheld.',
      regulacion:
        'Government debt, placed by Hacienda on the Central Bank’s Central Directo.',
      acceso:
        'Requires a digital signature and a Central Directo account. It is not sold on the exchange, and redeeming early depends on the issuer.',
      minimos: '₡250,000 or $1,000.',
      moneda: 'Colones or dollars.',
    },
  },
  {
    id: 'puesto-de-bolsa',
    label: 'Account at a puesto de bolsa',
    origin: 'local',
    cells: {
      costos:
        'A commission on each purchase or sale, according to the puesto’s fee schedule.',
      impuestos: '15% on Costa Rican-source interest, dividends and gains.',
      regulacion:
        'SUGEVAL; 16 puestos on the BNV’s list in December 2026. No FGD.',
      acceso:
        'Mostly government and bank bonds; some puestos offer international markets.',
      minimos: 'Around $150,000, according to the BNV.',
      moneda:
        'Colones and dollars; in September 2026, 29.3% of what traded on the BNV was in dollars.',
    },
  },
  {
    id: 'app-de-puesto',
    label: 'A puesto’s app (avit, Órbita)',
    origin: 'local',
    cells: {
      costos:
        'avit: the fees in each fund’s prospectus and 1% a year on managed portfolios. Órbita: no commission per investment, with a planned monthly subscription and no published amount (July 2026).',
      impuestos:
        'Depends on the product. As of December 6, 2026, it could not be confirmed how foreign ETFs bought through a local puesto are taxed.',
      regulacion: 'SUGEVAL: both apps belong to puestos de bolsa.',
      acceso:
        'Online account opening. Money market funds, ETF portfolios and US Treasury bonds (avit), or an automatic portfolio with an S&P 500 ETF (Órbita).',
      minimos:
        'From $1 in funds and $200 in ETF portfolios (avit); from $10 (Órbita).',
      moneda: 'Colones or dollars; avit lets you switch currency in the app.',
    },
  },
  {
    id: 'pension-voluntaria',
    label: 'Voluntary pension',
    origin: 'local',
    cells: {
      costos:
        'Annual fee on the balance of 1.50% in colones and 0.80% to 1.00% in dollars (January 2026).',
      impuestos:
        'Contributions deductible up to 10% of gross income; returns and benefits exempt.',
      regulacion: 'SUPEN.',
      acceso:
        'Withdrawal without repaying the benefits from age 57 with 66 months in the plan.',
      minimos: 'Contributions from ₡5,000 a month.',
      moneda: 'Colones, dollars or both.',
    },
  },
  {
    id: 'etf-eeuu',
    label: 'US ETF at a US broker',
    origin: 'exterior',
    cells: {
      costos:
        'Per order: $0 at Schwab, a $0.10 or $0.15 clearing fee at Hapi and $0.005 per share, with a minimum of $1, at Interactive Brokers. Add the fund’s expenses and the wires: $22 to $85 per transfer from Banco Nacional (2024 fee schedule) and up to $25 per withdrawal.',
      impuestos:
        'The US withholds 30% of dividends. As of December 6, 2026, Costa Rica did not tax that income and bill 25.796 was still in committee. US estate tax on anything above $60,000.',
      regulacion:
        'US regulators. SIPC covers up to $500,000 if the broker fails; it does not cover market losses.',
      acceso:
        'Confirmed at Interactive Brokers and Hapi; likely at Schwab; not at Vanguard, Robinhood, Firstrade or XTB (December 6, 2026).',
      minimos:
        '$0 at Interactive Brokers and Schwab; deposits from $5 by SafetyPay at Hapi.',
      moneda:
        'Dollars: if your expenses are in colones, you carry the exchange rate risk.',
    },
  },
  {
    id: 'etf-irlanda',
    label: 'Irish ETF (UCITS)',
    origin: 'exterior',
    cells: {
      costos:
        'In the rows checked of Interactive Brokers’ European fee schedule (Austria, Belgium and the Baltic exchanges), the tiered plan charges 0.05% per order, with a minimum of €1.25. Add the fund’s expenses and the same wires as with a US ETF.',
      impuestos:
        '15% withheld inside the fund on US dividends; nothing from the investor. It generally does not count for US estate tax.',
      regulacion:
        'Fund regulated in the European Union; the account’s protection depends on the broker.',
      acceso:
        'Requires a broker with access to European exchanges. Interactive Brokers restricts funds without a KID document only for retail clients in Europe and the United Kingdom.',
      minimos: '$0 at Interactive Brokers.',
      moneda:
        'Depending on the exchange, it is bought in dollars, euros or pounds. Converting currency at Interactive Brokers costs at least $2 per order.',
    },
  },
]

export const COMPARISON_SOURCES: Source[] = [
  SOURCES.BCCR_IMCE_2026_10,
  SOURCES.BAC_CDP,
  SOURCES.NACION_CDP_COLONES_2026_05,
  SOURCES.EF_CDP_COLONES_2026_08,
  SOURCES.EF_CDP_DOLARES_2026_08,
  SOURCES.BCCR_FGD,
  SOURCES.EF_FGD_2024,
  SOURCES.POPULAR_SAFI_INFORME,
  SOURCES.SUGEVAL_EN_QUE_INVERTIR,
  SOURCES.BNV_FAQ,
  SOURCES.EF_APPS_2026_07,
  SOURCES.NACION_BCR_SAFI_2026,
  SOURCES.EF_INMOBILIARIOS_2025,
  SOURCES.HACIENDA_TESORO_DIRECTO,
  SOURCES.CENTRAL_DIRECTO_GUIA,
  SOURCES.BNV_PUESTOS,
  SOURCES.EF_PUESTOS_2025,
  SOURCES.POPULAR_PENSIONES_2026_01,
  SOURCES.BAC_PENSION_VOLUNTARIA,
  SOURCES.TELETICA_PENSION_VOLUNTARIA_2026,
  SOURCES.LEY_9635,
  SOURCES.IBKR_COMISIONES,
  SOURCES.IBKR_COMISIONES_EUROPA,
  SOURCES.IBKR_CAMBIO_DE_MONEDA,
  SOURCES.IBKR_PAISES,
  SOURCES.IBKR_MINIMOS,
  SOURCES.IBKR_OTROS_CARGOS,
  SOURCES.IBKR_PRIIPS,
  SOURCES.SCHWAB_CUENTA,
  SOURCES.HAPI_COMISIONES,
  SOURCES.WISE_BNCR,
  SOURCES.IRS_NO_RESIDENTES,
  SOURCES.DELFINO_25796,
  SOURCES.IRS_SUCESIONES,
  SOURCES.SIPC,
  SOURCES.SSGA_UCITS,
  SOURCES.TAXES_FOR_EXPATS,
  SOURCES.XTB_PAISES,
  SOURCES.FIRSTRADE_PAISES,
  SOURCES.VANGUARD_APERTURA,
  SOURCES.ROBINHOOD_REQUISITOS,
]

/* ── net return: local dollar CDP versus a foreign fund ── */

export const NET_RETURN_FIELDS: SliderDefinition<NetReturnFieldId>[] = [
  {
    id: 'amount',
    label: 'Amount in dollars',
    min: 1_000,
    max: 100_000,
    step: 1_000,
    initial: 10_000,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Term',
    min: 1,
    max: 30,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'cdpRate',
    label: 'CDP gross rate (assumption)',
    min: 0,
    max: 0.08,
    step: 0.001,
    initial: 0.047,
    format: 'percent',
  },
  {
    id: 'fundReturn',
    label: 'Fund total return (assumption)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
  {
    id: 'dividendYield',
    label: 'Part paid as dividends (assumption)',
    min: 0,
    max: 0.04,
    step: 0.001,
    initial: 0.015,
    format: 'percent',
  },
  {
    id: 'fundFee',
    label: 'Fund annual expenses (assumption)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
]

export const NET_DOMICILES: DomicileOption[] = [
  { value: 'eeuu', label: 'US ETF (30%)', withholding: 0.3 },
  { value: 'irlanda', label: 'Irish ETF (15%)', withholding: 0.15 },
]

export const NET_RETURN_SERIES: ChartSeries[] = [
  { key: 'cdp', label: 'Dollar CDP, after the 15%', color: 'signal' },
  {
    key: 'fondo',
    label: 'Fund abroad, after withholding, expenses and wires',
    color: 'alt',
  },
  {
    key: 'bruto',
    label: 'Fund with no costs or taxes',
    color: 'muted',
    dashed: true,
  },
]

/* ── decision aid ── */

export const DECISION_QUESTIONS: DecisionQuestion[] = [
  {
    id: 'monto',
    prompt: 'How much are you going to invest?',
    options: [
      {
        value: 'menos-1000',
        label: 'Less than $1,000',
        local:
          'There are funds from about ₡5,000 or $10 and apps from $1; a dollar CDP can be opened from $100 at several institutions.',
        foreign:
          'Each transfer from Banco Nacional costs at least $22 (2024 fee schedule): 2.2% of $1,000, and more on smaller amounts.',
        sources: [
          SOURCES.BNV_FAQ,
          SOURCES.EF_APPS_2026_07,
          SOURCES.EF_CDP_DOLARES_2026_08,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'hasta-10000',
        label: 'From $1,000 to $10,000',
        local:
          'It is enough for Tesoro Directo, which asks for a minimum of ₡250,000 or $1,000. An account of your own at a puesto de bolsa is aimed at amounts of about $150,000.',
        foreign:
          'The fixed charge weighs less: with Banco Nacional’s 2024 fee schedule, sending $10,000 costs $42, 0.42%.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.BNV_FAQ,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'mas-de-10000',
        label: 'More than $10,000',
        local:
          'The FGD covers ₡6,000,000 per person per institution; anything above that depends on the institution, except at BCR and Banco Nacional.',
        foreign:
          'Above $60,000 in US stocks or ETFs, your heirs would face that country’s estate tax; an Irish ETF generally stays outside it.',
        sources: [
          SOURCES.BCCR_FGD,
          SOURCES.EF_FGD_2024,
          SOURCES.IRS_SUCESIONES,
          SOURCES.TAXES_FOR_EXPATS,
        ],
      },
    ],
  },
  {
    id: 'plazo',
    prompt: 'When will you need the money?',
    options: [
      {
        value: 'menos-de-uno',
        label: 'In less than a year',
        local:
          'A money market fund pays out in two days at most; a CDP may not let you get out before the end of its term.',
        foreign:
          'Bringing the money back can cost a withdrawal fee at the broker and a receiving fee at the bank, and a Banco Nacional wire took three to five business days in 2024.',
        sources: [
          SOURCES.SUGEVAL_EN_QUE_INVERTIR,
          SOURCES.NACION_CDP_COLONES_2026_05,
          SOURCES.IBKR_OTROS_CARGOS,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'uno-a-cinco',
        label: 'In one to five years',
        local:
          'A CDP or a Tesoro Directo security is bought for a term you can choose. Tesoro Directo is not traded on the exchange, and only the issuer decides whether to accept redeeming it before maturity.',
        foreign:
          'A stock fund can be worth less than what you put in at the end of a short term, and the exchange rate moves too.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.CENTRAL_DIRECTO_GUIA,
          SOURCES.OBSERVADOR_DOLAR_2026_12,
        ],
      },
      {
        value: 'mas-de-cinco',
        label: 'In more than five years',
        local:
          'Contributions to the voluntary pension carry tax benefits, which you keep if you withdraw at 57 with at least 66 months in the plan; an early withdrawal means paying them back.',
        foreign:
          'Annual costs add up: the 30% or 15% withholding on each dividend and the fund’s expenses are charged every year.',
        sources: [
          SOURCES.BAC_PENSION_VOLUNTARIA,
          SOURCES.IRS_NO_RESIDENTES,
          SOURCES.SSGA_UCITS,
        ],
      },
    ],
  },
  {
    id: 'moneda',
    prompt: 'What currency are your goals in?',
    options: [
      {
        value: 'colones',
        label: 'In colones',
        local:
          'A CDP or a fund in colones has no exchange rate risk. In September 2026, 12-month CDPs in colones were agreed at an average of 5.7% gross.',
        foreign:
          'What you invest abroad stays in dollars or euros: from June 21, 2022 to December 2, 2026, the dollar lost 36.4% against the colón.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.OBSERVADOR_DOLAR_2026_12],
      },
      {
        value: 'dolares',
        label: 'In dollars',
        local:
          'There are CDPs, funds and Tesoro Directo in dollars, at lower rates than in colones: 4.7% against 5.7% gross at 12 months in September 2026.',
        foreign:
          'If your expenses are in dollars, the exchange rate matters less; the transfer costs remain.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.WISE_BNCR],
      },
      {
        value: 'ambas',
        label: 'In both',
        local:
          'You can keep one part in colones and another in dollars without leaving the country.',
        foreign:
          'What you invest abroad stays in dollars, and the part of your goals that is in colones is exposed to the exchange rate.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.OBSERVADOR_DOLAR_2026_12],
      },
    ],
  },
  {
    id: 'tramites',
    prompt: 'How much paperwork are you willing to handle?',
    options: [
      {
        value: 'poco',
        label: 'As little as possible',
        local:
          'A CDP can be opened through online banking, and the institution withholds the tax as a single, final tax, so you do not have to declare that interest.',
        foreign:
          'Opening an account abroad requires documents such as a passport, proof of address and Form W-8BEN, and at BAC you have to activate international transfers before sending.',
        sources: [
          SOURCES.BAC_CDP,
          SOURCES.LEY_9635,
          SOURCES.SCHWAB_APERTURA,
          SOURCES.FIRSTRADE_PAISES,
          SOURCES.BAC_ENVIAR,
        ],
      },
      {
        value: 'algo',
        label: 'Some paperwork',
        local:
          'Tesoro Directo requires a digital signature, the Central Bank’s “Conozca a su cliente” (know your customer) form and a bank account.',
        foreign:
          'Whoever withholds in the US reports the payment and the amount withheld on Form 1042-S, and BAC asks for proof of the source of funds if an incoming transfer to an individual exceeds $25,000.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.IRS_PUB_515,
          SOURCES.BAC_RECIBIR,
        ],
      },
      {
        value: 'mucho',
        label: 'I do not mind',
        local:
          'An account of your own at a puesto de bolsa gives access to government and bank bonds on the BNV; each purchase or sale pays a commission.',
        foreign:
          'If you die with more than $60,000 in assets situated in the US, your heirs must file Form 706-NA with the IRS.',
        sources: [
          SOURCES.BNV_FAQ,
          SOURCES.EF_PUESTOS_2025,
          SOURCES.IRS_SUCESIONES,
        ],
      },
    ],
  },
]

export const KEY_POINTS: string[] = [
  'Each product has its own supervisor: SUGEF for deposits, SUGEVAL for securities and funds, SUPEN for pensions and SUGESE for insurance. A company registered with SUGEF only under the anti-money-laundering law has no supervision of its solvency and no permission to take savings.',
  'The FGD covers up to ₡6,000,000 of principal per person per institution. In 2024, people who had more than that at Coopeservidores and Desyfin recovered only part of the excess, and even the covered amounts took months to be paid.',
  'Abroad, fixed costs weigh heavily: with Banco Nacional’s fee schedule as checked in 2024, each transfer costs at least $22, so sending small amounts every month makes the investment more expensive.',
  'As of December 6, 2026, Costa Rica withholds 15% on local interest and does not tax an individual’s foreign-source income; the US withholds 30% of dividends and charges estate tax on its shares above $60,000. Bill 25.796, which would tax foreign income, was still in committee.',
  'Investing in dollars with an income in colones adds the exchange rate to the result: from June 21, 2022 to December 2, 2026, the dollar lost 36.4% against the colón.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'registro',
    prompt:
      'A company says it is “registered with SUGEF” under article 15 of Ley 7786 and offers a high rate on your savings. What does that registration mean?',
    options: [
      {
        id: 'a',
        text: 'That SUGEF supervises its solvency and the FGD covers the deposits.',
      },
      {
        id: 'b',
        text: 'That it is registered only to prevent money laundering, with no supervision of its solvency and no permission to take savings.',
      },
      { id: 'c', text: 'That SUGEVAL approved its investment products.' },
      { id: 'd', text: 'That the Central Bank guarantees the rate offered.' },
    ],
    answer: 'b',
    explanation:
      'Registration under articles 15 and 15 bis is an anti-money-laundering control. According to SUGEF, only banks, savings and credit cooperatives, non-bank finance companies, mutuales and institutions created by special law may take savings from the public, and those appear on its list of supervised institutions. SUGEVAL, for its part, publishes alerts about entities that offer investments without being registered.',
  },
  {
    id: 'garantia',
    prompt:
      'A person has ₡10,000,000 in a CDP at a supervised cooperative and another ₡10,000,000 at BCR. If both institutions failed, what would protect that money?',
    options: [
      {
        id: 'a',
        text: 'A single cap of ₡6,000,000, because the FGD covers per person.',
      },
      {
        id: 'b',
        text: 'At the cooperative, ₡6,000,000 from the FGD; at BCR, the FGD plus the State guarantee on the rest.',
      },
      {
        id: 'c',
        text: 'The full ₡20,000,000, because both are supervised by SUGEF.',
      },
      {
        id: 'd',
        text: 'Nothing, because the FGD only covers savings accounts.',
      },
    ],
    answer: 'b',
    explanation:
      'The FGD cap is ₡6,000,000 of principal per person per institution, on demand and term deposits. BCR and Banco Nacional also have the State guarantee. At the cooperative, the other ₡4,000,000 would depend on what is recovered from its assets: at Coopeservidores, those above the cap recovered 63.44% of the excess, and payment of the covered amounts began three and a half months after the intervention.',
  },
  {
    id: 'transferencias',
    prompt:
      'You want to send $6,000 a year to a US broker. With Banco Nacional’s fee schedule as checked in 2024 (0.35% plus $7, with a minimum of $22), how much does the bank charge if you do it in 12 monthly transfers, and if you do it in one?',
    options: [
      {
        id: 'a',
        text: 'The same, because the fee is a percentage of the amount.',
      },
      { id: 'b', text: '$264 in 12 transfers and $28 in one.' },
      { id: 'c', text: '$84 in 12 transfers and $28 in one.' },
      { id: 'd', text: '$22 in 12 transfers and $85 in one.' },
    ],
    answer: 'b',
    explanation:
      'Each $500 transfer gives 0.35% × 500 + 7 = $8.75, below the minimum, so it pays $22: 12 × 22 = $264, 4.4% of what was sent. One $6,000 transfer costs 0.35% × 6,000 + 7 = $28, 0.47%. On top of that come the intermediary banks’ charges and, if the money starts in colones, the exchange rate spread.',
  },
  {
    id: 'dividendos',
    prompt:
      'A person resident in Costa Rica receives a $100 dividend from a US-domiciled ETF. Under the rules in force on December 6, 2026, how much is left?',
    options: [
      {
        id: 'a',
        text: '$70: the US withholds 30% and Costa Rica does not tax that foreign-source income.',
      },
      {
        id: 'b',
        text: '$85: the US withholds 15% under a treaty with Costa Rica.',
      },
      { id: 'c', text: '$59.50: 30% in the US and another 15% in Costa Rica.' },
      { id: 'd', text: '$100: dividends from funds pay no tax.' },
    ],
    answer: 'a',
    explanation:
      'Costa Rica has no income tax treaty with the US, so the withholding is the full 30% rate. Under Ley 10381, Costa Rica does not currently tax an individual’s foreign-source income. The $59.50 is what would happen if bill 25.796 were passed as introduced: 15% on the $70 that remain. As of December 6, 2026, it was still in committee, with no committee report. An Irish ETF has 15% withheld inside the fund instead of 30%. Confirm your case with a tax professional.',
  },
  {
    id: 'tipo-de-cambio',
    prompt:
      'Someone changed ₡1,000,000 into dollars on January 2, 2026, at ₡497.07, and the investment gained 4% in dollars. If they change back into colones at ₡442.68, the Monex average of December 4, 2026, what is the result in colones?',
    options: [
      { id: 'a', text: 'A 4% gain, the same as in dollars.' },
      { id: 'b', text: 'A loss of about 7.4%.' },
      { id: 'c', text: 'A loss of about 10.9%.' },
      { id: 'd', text: 'A gain of about 15%.' },
    ],
    answer: 'b',
    explanation:
      'The dollar fell from ₡497.07 to ₡442.68, a drop of 10.9%. The $2,011.79 bought grew to $2,092.26, which at ₡442.68 comes to about ₡926,200: 7.4% less than the initial million, before the bank’s exchange rate spread. To avoid a loss in colones, the investment needed to gain 12.3% in dollars.',
  },
]
