import type { Source } from '@/lib/sources/types'

/**
 * English entries for the sources that more than one lesson cites, keyed by
 * id. Same ids, links and dates as the Spanish edition; descriptive titles,
 * publishers and notes in English. The index return series live in
 * RETURN_SOURCES_EN (lib/data/constants).
 */
export const SHARED_SOURCES_EN = {
  // fundamentos, costa-rica, mercados-e-indices, bonos, portafolio, reversion-y-pares, bots-de-trading
  BCCR_IMCE_2026_10: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, economic report',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Financial wealth of the private sector (pages 30 and 34), trading on the Bolsa Nacional de Valores (pages 38 and 43), the Tasa Básica Pasiva (benchmark deposit rate) and negotiated lending and deposit rates as of September 2026 (pages 45 and 47), the premium for saving in colones (page 48), and Tesoro Directo and TUDES rates (page 53).',
  },
  // fundamentos, bonos
  REVISTA_EYN_INFLACION_2026_10: {
    id: 'revista-eyn-inflacion-2026-10',
    short: 'Revista E&N',
    title: 'Costa Rica registra una inflación interanual de 0,55% en octubre',
    publisher: 'Revista Estrategia & Negocios',
    url: 'https://www.revistaeyn.com/centroamericaymundo/costa-rica-registra-una-inflacion-interanual-de-055-en-octubre-PM32581835',
    published: '2026-11',
    accessed: '2026-12-06',
    note: 'INEC figure published on November 6, 2026. Press: the INEC site could not be read.',
  },
  // fundamentos, costa-rica, bonos, portafolio, reversion-y-pares
  DELFINO_TIPO_DE_CAMBIO_2018: {
    id: 'delfino-tipo-de-cambio-2018',
    short: 'Delfino.cr',
    title:
      'Colón se depreció casi 7% durante el 2018, tendencia podría continuar durante 2019',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2018/12/colon-se-deprecio-casi-7-durante-el-2018-tendencia-podria-continuar-durante-2019/',
    published: '2018-12-31',
    accessed: '2026-12-06',
  },
  // fundamentos, costa-rica, portafolio, reversion-y-pares
  EL_FINANCIERO_TIPO_DE_CAMBIO_2022: {
    id: 'el-financiero-tipo-de-cambio-2022',
    short: 'El Financiero',
    title: 'Tipo de cambio cayó 7,01% en 2022…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/tipo-de-cambio-cayo-701-en-2022-la-magnitud-de/JF2LDGIEUZE5NOJGCKZRIC7FQI/story/',
    published: '2023-01-03',
    accessed: '2026-12-06',
    note: 'Monex weighted average: close of 2021, high of June 21, 2022, and close of 2022. Press: the BCCR series could not be read.',
  },
  // fundamentos, costa-rica
  EL_FINANCIERO_TIPO_DE_CAMBIO_2023: {
    id: 'el-financiero-tipo-de-cambio-2023',
    short: 'El Financiero',
    title: 'Promedio del tipo de cambio anual fue el menor…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/promedio-del-tipo-de-cambio-anual-fue-el-menor/O34ELJLC75BWZA6JN4V24UMHIE/story/',
    published: '2023-12-31',
    accessed: '2026-12-06',
    note: 'Monex close in 2023.',
  },
  // fundamentos, costa-rica, bonos, portafolio
  EL_OBSERVADOR_DOLAR_2026_12_02: {
    id: 'el-observador-dolar-2026-12-02',
    short: 'El Observador',
    title:
      'Dólar abre diciembre con nuevo mínimo histórico y Monex registra su segundo mayor volumen negociado',
    publisher: 'El Observador',
    url: 'https://observador.cr/dolar-abre-diciembre-con-nuevo-minimo-historico-y-monex-registra-su-segundo-mayor-volumen-negociado/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Monex average for January 2, 2026.',
  },
  // fundamentos, costa-rica, tendencia-y-momentum, reversion-y-pares, ia-y-agentes
  LA_NACION_TIPO_DE_CAMBIO_2026_12_05: {
    id: 'la-nacion-tipo-de-cambio-2026-12-05',
    short: 'La Nación',
    title: 'Tipo de cambio del dólar cierra a la baja en…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/tipo-de-cambio-del-dolar-cierra-a-la-baja-en/BIL2P6JYRJFLBHKTKFWG7AHAHM/story/',
    published: '2026-12-05',
    accessed: '2026-12-06',
    note: 'Monex low of December 3, 2026, and bank counter prices on December 5.',
  },
  // fundamentos, costa-rica
  LA_NACION_DOLAR_2026_02_26: {
    id: 'la-nacion-dolar-2026-02-26',
    short: 'La Nación',
    title: 'Precio del dólar se encamina a cumplir cuatro años…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/precio-del-dolar-se-encamina-a-cumplir-cuatro-anos/5NTJIT3ZWJA3HPSD32JKBD6WSQ/story/',
    published: '2026-02-26',
    accessed: '2026-12-06',
    note: 'Managed float regime and BCCR interventions.',
  },
  // fundamentos, costa-rica, bonos
  BCCR_FGD: {
    id: 'bccr-fgd',
    short: 'BCCR, FGD',
    title: 'Fondo de Garantía de Depósitos',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/fondo-garantia-depositos.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date; the cap and the covered institutions are the ones it showed in December 2026.',
  },
  // fundamentos, costa-rica, bonos
  EL_OBSERVADOR_FGD_2021: {
    id: 'el-observador-fgd-2021',
    short: 'El Observador',
    title:
      'Ahorros de costarricenses estarán protegidos hasta ₡6 millones en 41 entidades financieras de Costa Rica',
    publisher: 'El Observador',
    url: 'https://observador.cr/ahorros-de-costarricenses-estaran-protegidos-hasta-6-millones-en-41-entidades-financieras-de-costa-rica/',
    published: '2021-09-30',
    accessed: '2026-12-06',
    note: 'Start of coverage in 2021; securities and investment funds are left out.',
  },
  // fundamentos, costa-rica, bonos
  EL_FINANCIERO_FGD_2024: {
    id: 'el-financiero-fgd-2024',
    short: 'El Financiero',
    title: '¿Qué es el Fondo de Garantía de Depósitos y cómo…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/que-es-el-fondo-de-garantia-de-depositos-y-como/SDSPBR2EDVDE7KTFPFXMTVAY2A/story/',
    published: '2024-05-22',
    accessed: '2026-12-06',
    note: 'State guarantee of the state-owned commercial banks.',
  },
  // fundamentos, costa-rica, bonos
  EL_FINANCIERO_COOPESERVIDORES_2024: {
    id: 'el-financiero-coopeservidores-2024',
    short: 'El Financiero',
    title: 'Coopeservidores: 13 respuestas para entender qué ha…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/coopeservidores-13-respuestas-para-entender-que-ha/GDAAPQZWAREUVD76SAEVK4S524/story/',
    published: '2024-08-08',
    accessed: '2026-12-06',
    note: 'Dates of the intervention and of the refunds; share capital is not covered.',
  },
  // fundamentos, costa-rica, bonos
  SEMANARIO_COOPESERVIDORES_2025: {
    id: 'semanario-coopeservidores-2025',
    short: 'Semanario Universidad',
    title:
      'Resolución de Coopeservidores cerró con una pérdida total de ₡158 mil millones para 5.500 ahorrantes',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/resolucion-de-coopeservidores-cerro-con-una-perdida-total-de-%c2%a2158-mil-millones-para-5-500-ahorrantes/',
    published: '2025-06-20',
    accessed: '2026-12-06',
  },
  // fundamentos, costa-rica, bonos
  EL_FINANCIERO_DESYFIN_2025: {
    id: 'el-financiero-desyfin-2025',
    short: 'El Financiero',
    title: 'Caso Desyfin: vea cuánto dinero se le devolverá a…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/caso-desyfin-vea-cuanto-dinero-se-le-devolvera-a/F2VL2Y54SRBMFFJ5EZLLEH4NTA/story/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Repayment plan announced on July 1, 2025.',
  },
  // fundamentos, costa-rica, bonos
  EL_FINANCIERO_CDP_COLONES_2026_08: {
    id: 'el-financiero-cdp-colones-2026-08',
    short: 'El Financiero',
    title: 'CDP en colones a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-colones-a-agosto-esto-pagan-14-entidades/QKZ4IOUXJJHZXOCI2PIXGZ4M4Q/story/',
    published: '2026-08-18',
    accessed: '2026-12-06',
    note: 'Net negotiated deposit rate by group of institutions at the end of July 2026.',
  },
  // fundamentos, costa-rica, bonos
  LA_NACION_CDP_COLONES_2026_05: {
    id: 'la-nacion-cdp-colones-2026-05',
    short: 'La Nación',
    title: 'CDP en colones: conozca cuánto pagan 13 entidades',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cdp-en-colones-conozca-cuanto-pagan-13-entidades/TDMUZXH7GNDFTL7M6AETHLUAEI/story/',
    published: '2026-05-05',
    accessed: '2026-12-06',
    note: 'Early cancellation depends on each institution.',
  },
  // fundamentos, costa-rica, etfs, bonos
  SUGEVAL_EN_QUE_INVERTIR: {
    id: 'sugeval-en-que-invertir',
    short: 'SUGEVAL',
    title: '¿En qué invertir?',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/en-que-invertir.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026. Redemption period of money market funds.',
  },
  // fundamentos, costa-rica, portafolio
  LA_NACION_ROP_2025_03: {
    id: 'la-nacion-rop-2025-03',
    short: 'La Nación',
    title: 'ROP: le contamos qué es, cómo funciona y cuándo…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/rop-le-contamos-que-es-como-funciona-y-cuando/SQI63DCZRRCMNBESVAQT7MNVRM/story/',
    published: '2025-03-28',
    accessed: '2026-12-06',
    note: 'Contribution to the ROP and how it is paid out at retirement.',
  },
  // fundamentos, costa-rica, portafolio
  LA_NACION_COMISION_ROP_2025_11: {
    id: 'la-nacion-comision-rop-2025-11',
    short: 'La Nación',
    title: '¿Cuánto pesa la comisión que cobran las operadoras…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cuanto-pesa-la-comision-que-cobran-las-operadoras/4D3A4GL2R5EFXATU7GFNBPNVBA/story/',
    published: '2025-11-07',
    accessed: '2026-12-06',
    note: 'ROP fee and the estimate by SUPEN (the pension regulator) of how the final balance is made up.',
  },
  // fundamentos, costa-rica, portafolio
  POPULAR_PENSIONES_COMPARATIVO_2026_01: {
    id: 'popular-pensiones-comparativo-2026-01',
    short: 'Popular Pensiones',
    title: 'Comparativo de rendimientos y comisiones, enero 2026',
    publisher: 'Popular Pensiones',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/02/Comparativo-de-Rendimientos-y-Comisiones-ENERO-2026.pdf',
    published: '2026-01-31',
    accessed: '2026-12-06',
    note: 'Annualised nominal return of the ROP, system average, as of January 31, 2026.',
  },
  // fundamentos, costa-rica
  BAC_PENSION_OBLIGATORIA: {
    id: 'bac-pension-obligatoria',
    short: 'BAC',
    title: 'Pensión obligatoria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-obligatoria',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026. Contribution to the FCL and withdrawal conditions.',
  },
  // fundamentos, portafolio, tendencia-y-momentum, reversion-y-pares
  MORNINGSTAR_MIND_THE_GAP_2026: {
    id: 'morningstar-mind-the-gap-2026',
    short: 'Morningstar',
    title: 'Mind the Gap 2026',
    publisher: 'Morningstar',
    url: 'https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf',
    published: '2026-08-06',
    accessed: '2026-12-06',
    note: 'About 23,000 U.S. funds and ETFs, ten years to December 31, 2025.',
  },
  // fundamentos, analisis-tecnico, estrategias
  CHAGUE_DE_LOSSO_GIOVANNETTI_2020: {
    id: 'chague-de-losso-giovannetti-2020',
    short: 'Chague et al.',
    title: 'Day trading for a living?',
    publisher: 'FGV EESP, working paper 525',
    url: 'https://ideas.repec.org/p/fgv/eesptd/525.html',
    published: '2020',
    accessed: '2026-12-06',
    note: 'People who started day trading Brazilian index futures between 2013 and 2015 and kept at it for at least 300 sessions. Working paper; the versions differ slightly in the figures.',
  },
  // fundamentos, estrategias
  SEBI_DERIVADOS_2026: {
    id: 'sebi-derivados-2026',
    short: 'SEBI',
    title:
      'Trading behaviour of individual traders in the equity derivatives segment (FY25-FY26)',
    publisher: 'Securities and Exchange Board of India',
    url: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf',
    published: '2026-08',
    accessed: '2026-12-06',
    note: 'Client-level data from the 15 largest intermediaries, about 90% of the people who trade derivatives in India.',
  },
  // costa-rica, estrategias, gestion-de-riesgo, bots-de-trading
  SUGEVAL_ALERTAS_AL_INVERSIONISTA: {
    id: 'sugeval-alertas-al-inversionista',
    short: 'SUGEVAL',
    title: 'Alertas al inversionista',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/alertas-al-inversionista.html',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'List of entities not registered in the Registro Nacional de Valores e Intermediarios (Costa Rica’s national register of securities and intermediaries). The page does not date each entry; the date is the day it was checked.',
  },
  // costa-rica, bonos, reversion-y-pares
  BCCR_TPM_2026_11: {
    id: 'bccr-tpm-2026-11',
    short: 'BCCR, monetary policy',
    title:
      'Por unanimidad, la Junta Directiva del BCCR acordó reducir la Tasa de Política Monetaria en 25 puntos base para ubicarla en 2,75% anual',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/noticias/comunicados-de-prensa/por-unanimidad-la-junta-directiva-del-bccr-acordo-reducir-la-tasa-de-politica-monetaria-en-25-puntos-base-para-ubicarla-en-2,75-porciento-anual.html',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'Inflation target of 3%.',
  },
  // costa-rica, bonos
  EL_FINANCIERO_CDP_DOLARES_2026_08: {
    id: 'el-financiero-cdp-dolares-2026-08',
    short: 'El Financiero',
    title: 'CDP en dólares a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-dolares-a-agosto-esto-pagan-14-entidades/FC2MA4U2TRB5LOTERIP27DMYKE/story/',
    published: '2026-08-20',
    accessed: '2026-12-06',
    note: 'Only the minimum amounts per institution are used.',
  },
  // costa-rica, bonos, reversion-y-pares
  BAC_CDP: {
    id: 'bac-cdp',
    short: 'BAC',
    title: 'Certificado de depósito a plazo',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/landing/certificado-de-deposito-plazo',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026. Terms, interest payments and early cancellation.',
  },
  // costa-rica, etfs
  CHACON_FONDOS_CR_2026: {
    id: 'chacon-fondos-cr-2026',
    short: 'Chacón',
    title: 'Retos de los fondos de inversión en Costa Rica',
    publisher: 'Presentation by Víctor Chacón at FIMVA',
    url: 'https://www.bcv.hn/wp-content/uploads/2026/07/Victor-Chacon-Fondos-CR-final_pdf.pdf',
    published: '2026-06-25',
    accessed: '2026-12-06',
    note: 'Industry figures as of March 2026.',
  },
  // costa-rica, bonos
  POPULAR_SAFI_INFORME_2025_T4: {
    id: 'popular-safi-informe-2025-t4',
    short: 'Popular SAFI',
    title:
      'Fondo de Inversión Mercado de Dinero Dólares: informe trimestral al 31 de diciembre de 2025',
    publisher: 'Popular Sociedad de Fondos de Inversión',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/01/02.-INFORME-TRIMESTRAL-MD.pdf',
    published: '2025-12-31',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs
  NACION_BCR_SAFI_FONDO_INMOBILIARIO_2026_10_28: {
    id: 'nacion-bcr-safi-fondo-inmobiliario-2026-10-28',
    short: 'La Nación',
    title:
      'Buyback of the Parque Empresarial del Pacífico and its effect on the BCR SAFI real estate fund',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/este-es-el-efecto-inmediato-para-los/QE4VWPU4NFFUTNAYY4FV46MKQ4/story/',
    published: '2026-10-28',
    accessed: '2026-12-06',
    note: 'Press. Descriptive title, not the literal one. Book value and market price of a fund unit.',
  },
  // costa-rica, bonos
  HACIENDA_TESORO_DIRECTO: {
    id: 'hacienda-tesoro-directo',
    short: 'Hacienda',
    title: 'Tesoro Directo',
    publisher: 'Ministerio de Hacienda',
    url: 'https://www.hacienda.go.cr/docs/TesoroDirecto.pdf',
    published: '2025-09-04',
    accessed: '2026-12-06',
    note: 'Fact sheet with requirements, minimums and conditions. The date is that of the rates shown in the document.',
  },
  // costa-rica, bonos
  BCCR_CENTRAL_DIRECTO_GUIA_2026: {
    id: 'bccr-central-directo-guia-2026',
    short: 'BCCR, Central Directo',
    title: 'Guía general Central Directo: invertir',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.centraldirecto.fi.cr/Sitio/CentralDirecto/Guias/Guia_del_Inversionista.pdf',
    published: '2026',
    accessed: '2026-12-06',
  },
  // costa-rica, bonos
  BNV_PREGUNTAS_FRECUENTES: {
    id: 'bnv-preguntas-frecuentes',
    short: 'BNV',
    title: 'Preguntas frecuentes',
    publisher: 'Bolsa Nacional de Valores',
    url: 'https://www.bolsacr.com/inversionistas/preguntas-frecuentes',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Page with no publication date, read in December 2026.',
  },
  // costa-rica, bonos, bots-de-trading
  EL_FINANCIERO_APPS_PARA_INVERTIR_2026_07: {
    id: 'el-financiero-apps-para-invertir-2026-07',
    short: 'El Financiero',
    title: 'Cómo funcionan las apps para invertir en Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/como-funcionan-las-apps-para-invertir-en/INQADBFTMJE7FPYKLETB3Y2UQQ/story/',
    published: '2026-07-08',
    accessed: '2026-12-06',
  },
  // costa-rica, portafolio
  BAC_PENSION_VOLUNTARIA: {
    id: 'bac-pension-voluntaria',
    short: 'BAC',
    title: 'Pensión complementaria voluntaria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-complementaria-voluntaria',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Information page from the pension fund operator about the incentive in article 71 of Ley 7983. The page has no publication date.',
  },
  // costa-rica, etfs, bots-de-trading
  IBKR_PAISES: {
    id: 'ibkr-paises',
    short: 'IBKR, countries',
    title: 'Available countries and territories',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/accounts/open-account-country-list.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  // costa-rica, bots-de-trading
  IBKR_MINIMOS: {
    id: 'ibkr-minimos',
    short: 'IBKR, minimums',
    title: 'Required minimums',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/accounts/required-minimums.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs, estrategias, backtesting, bots-de-trading
  IBKR_COMISIONES_ACCIONES: {
    id: 'ibkr-comisiones-acciones',
    short: 'IBKR, commissions',
    title: 'Commissions: stocks, ETFs and warrants',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'IBKR Pro fixed pricing plan for U.S. stocks and ETFs.',
  },
  // costa-rica, etfs
  IBKR_PRIIPS: {
    id: 'ibkr-priips',
    short: 'IBKR, PRIIPs',
    title: 'PRIIPs regulation',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/support/faq/content/priips-regulation-1136192471',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs, estrategias
  HAPI_COMISIONES: {
    id: 'hapi-comisiones',
    short: 'Hapi',
    title: "What are Hapi's commissions and fees?",
    publisher: 'Hapi',
    url: 'https://help.hapi.trade/en/articles/8976002-what-are-hapi-s-commissions-and-fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Includes a deposit method specific to Costa Rica.',
  },
  // costa-rica, etfs
  SCHWAB_INTERNACIONAL_APERTURA: {
    id: 'schwab-internacional-apertura',
    short: 'Schwab',
    title: 'Schwab One International: opening an account',
    publisher: 'Charles Schwab',
    url: 'https://international.schwab.com/open-account-intro',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Costa Rica appears in the country selector, which does not confirm that the account will be approved.',
  },
  // costa-rica, bots-de-trading
  XTB_PAISES: {
    id: 'xtb-paises',
    short: 'XTB',
    title: 'Which countries do you accept clients from?',
    publisher: 'XTB',
    url: 'https://www.xtb.com/int/help-center/trading-account-2-4/which-countries-do-you-accept-clients-from',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'List in force since March 2026 for XTB International Limited.',
  },
  // costa-rica, gestion-de-riesgo
  SIPC_QUE_PROTEGE: {
    id: 'sipc-que-protege',
    short: 'SIPC',
    title: 'What SIPC Protects',
    publisher: 'Securities Investor Protection Corporation',
    url: 'https://www.sipc.org/for-investors/what-sipc-protects',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Up to $500,000 per customer, of which $250,000 may be cash. It does not require the customer to live in the United States.',
  },
  // costa-rica, bonos
  WISE_TRANSFERENCIAS_BNCR: {
    id: 'wise-transferencias-bncr',
    short: 'Wise',
    title: 'Transferencias internacionales con el Banco Nacional de Costa Rica',
    publisher: 'Wise',
    url: 'https://wise.com/cr/blog/transferencias-internacionales-banco-nacional-costa-rica',
    published: '2024-10-11',
    accessed: '2026-12-06',
    note: 'Secondary source that cites the bank’s fee schedule, checked on October 11, 2024. Useful only as a reference for the order of magnitude.',
  },
  // costa-rica, bonos, estrategias, reversion-y-pares
  LEY_9635: {
    id: 'ley-9635',
    short: 'Ley 9635',
    title:
      'Ley de Fortalecimiento de las Finanzas Públicas, Alcance 202 a La Gaceta',
    publisher: 'Imprenta Nacional',
    url: 'https://www.imprentanacional.go.cr/pub/2018/12/04/ALCA202_04_12_2018.pdf',
    published: '2018-12-04',
    accessed: '2026-12-06',
    note: 'Original text of chapter XI of the Ley del Impuesto sobre la Renta (income tax law). Later amendments to those articles were not reviewed, except Ley 10381.',
  },
  // costa-rica, etfs, bonos, estrategias
  LEY_10381: {
    id: 'ley-10381',
    short: 'Ley 10381',
    title: 'Ley 10381: modificación a la Ley 7092 del impuesto sobre la renta',
    publisher: 'La Gaceta No. 180, copy published by EY',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-publicacion-ley-10-381.pdf',
    published: '2023-10-02',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs, bonos, estrategias
  KPMG_EXPEDIENTE_25796: {
    id: 'kpmg-expediente-25796',
    short: 'KPMG',
    title:
      'Newsflash del 29 de setiembre de 2026: proyecto sobre rentas pasivas de fuente extranjera',
    publisher: 'KPMG Costa Rica',
    url: 'https://kpmg.com/cr/es/insights/2026/09/newsflash-29-sep.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Summary by an advisory firm; the text of the bill was not read.',
  },
  // costa-rica, etfs, bonos
  NACION_RENTAS_PASIVAS_2026: {
    id: 'nacion-rentas-pasivas-2026',
    short: 'La Nación',
    title: 'Cómo se cobraría el impuesto a las rentas pasivas',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/como-se-cobraria-el-impuesto-a-las-rentas-pasivas/2F2BL27YZZDVRLWUQWQS5QVNBI/story/',
    published: '2026-09-24',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs, bonos, estrategias, bitcoin-y-cripto
  DELFINO_EXPEDIENTE_25796: {
    id: 'delfino-expediente-25796',
    short: 'Delfino.cr',
    title: 'Expediente 25.796: gravamen de rentas pasivas de fuente extranjera',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/asamblea/proyecto/25796',
    published: '2026-09-22',
    accessed: '2026-12-06',
    note: 'In the Comisión de Asuntos Hacendarios (the legislature’s tax and budget committee), with no committee report.',
  },
  // costa-rica, etfs, bonos, bots-de-trading
  IRS_TRATADOS_DE_RENTA: {
    id: 'irs-tratados-de-renta',
    short: 'IRS, treaties',
    title: 'United States income tax treaties, A to Z',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z',
    published: '2026-01-03',
    accessed: '2026-12-06',
    note: 'Ireland is on the list; Costa Rica is not.',
  },
  // costa-rica, etfs, bonos
  IRS_NO_RESIDENTES: {
    id: 'irs-no-residentes',
    short: 'IRS, nonresidents',
    title: 'Taxation of nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/taxation-of-nonresident-aliens',
    published: '2026-02-17',
    accessed: '2026-12-06',
    note: 'Flat 30% rate on U.S.-source dividends, unless a treaty applies.',
  },
  // costa-rica, etfs, bonos
  IRS_PUBLICACION_515: {
    id: 'irs-publicacion-515',
    short: 'IRS, Pub. 515',
    title:
      'Publication 515: Withholding of tax on nonresident aliens and foreign entities',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/pub/irs-prior/p515--2026.pdf',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Edition for use in 2026.',
  },
  // costa-rica, bonos
  IRS_INTERESES_EXENTOS_NO_RESIDENTES: {
    id: 'irs-intereses-exentos-no-residentes',
    short: 'IRS, exempt interest',
    title: 'Nontaxable types of interest income for nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/nontaxable-types-of-interest-income-for-nonresident-aliens',
    published: '2026-09-16',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs, bonos, tendencia-y-momentum
  IRS_SUCESIONES_NO_RESIDENTES: {
    id: 'irs-sucesiones-no-residentes',
    short: 'IRS, estate tax',
    title: 'Some nonresidents with U.S. assets must file estate tax returns',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/some-nonresidents-with-us-assets-must-file-estate-tax-returns',
    published: '2026-11-23',
    accessed: '2026-12-06',
  },
  // costa-rica, etfs
  IRS_FORMULARIO_706_NA: {
    id: 'irs-formulario-706-na',
    short: 'IRS, 706-NA',
    title: 'Instructions for Form 706-NA',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/instructions/i706na',
    published: '2026-04-30',
    accessed: '2026-12-06',
    note: 'Instructions revised in September 2025; page updated on April 30, 2026.',
  },
  // costa-rica, etfs
  USC_26_2001: {
    id: 'usc-26-2001',
    short: '26 USC 2001',
    title: '26 U.S. Code § 2001: Imposition and rate of tax',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2001',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Current text of the estate tax rate schedule.',
  },
  // costa-rica, etfs
  USC_26_2104: {
    id: 'usc-26-2104',
    short: '26 USC 2104',
    title: '26 U.S. Code § 2104: Property within the United States',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2104',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Current text: only shares of U.S. corporations count as property situated in the United States.',
  },
  // costa-rica, etfs, bonos
  TAXES_FOR_EXPATS_IMPUESTO_SUCESORIO: {
    id: 'taxes-for-expats-impuesto-sucesorio',
    short: 'Taxes for Expats',
    title:
      'U.S. estate tax for nonresident aliens: exemption and U.S.-situs assets',
    publisher: 'Taxes for Expats',
    url: 'https://www.taxesforexpats.com/articles/non-us-citizens/nonresident-alien-estate-tax-exemption-us-situs-assets.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Tax advisory firm. The title is a description.',
  },
  // costa-rica, etfs
  SSGA_ETF_EEUU_O_UCITS: {
    id: 'ssga-etf-eeuu-o-ucits',
    short: 'State Street',
    title: 'Considerations for non-US investors: US ETFs vs Irish UCITS',
    publisher: 'State Street Investment Management',
    url: 'https://www.ssga.com/us/en/institutional/insights/considerations-for-non-us-investors-us-etfs-vs-irish-ucits',
    published: '2026-06-02',
    accessed: '2026-12-06',
    note: 'Source from a fund issuer. The text of the treaty between the United States and Ireland was not reviewed.',
  },
  // costa-rica, bitcoin-y-cripto, bots-de-trading
  CONSORTIUM_LEY_10961: {
    id: 'consortium-ley-10961',
    short: 'Consortium Legal',
    title: 'Regulación de activos virtuales en Costa Rica',
    publisher: 'Consortium Legal',
    url: 'https://consortiumlegal.com/2026/06/24/regulacion-activos-virtuales-costa-rica/',
    published: '2026-06-24',
    accessed: '2026-12-06',
    note: 'Publication in La Gaceta on June 19, 2026, entry into force three months later, and scope of the reform.',
  },
  // costa-rica, bitcoin-y-cripto, bots-de-trading
  LEXLATIN_LEY_10961: {
    id: 'lexlatin-ley-10961',
    short: 'LexLatin',
    title:
      'Costa Rica: proveedores de activos virtuales y el cambio de la Ley 10961',
    publisher: 'LexLatin',
    url: 'https://lexlatin.com/opinion/costa-rica-proveedores-activos-virtuales-cambio-ley-10961',
    published: '2026-10-02',
    accessed: '2026-12-06',
  },
  // costa-rica, bitcoin-y-cripto
  DELFINO_LEY_CRIPTOACTIVOS: {
    id: 'delfino-ley-criptoactivos',
    short: 'Delfino.cr',
    title:
      'Asamblea aprueba regulación de criptoactivos contra lavado de dinero',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/05/asamblea-aprueba-regulacion-de-criptoactivos-contra-lavado-de-dinero',
    published: '2026-05',
    accessed: '2026-12-06',
  },
  // mercados-e-indices, etfs
  SSGA_SPY: {
    id: 'ssga-spy',
    short: 'State Street SPY',
    title: 'State Street SPDR S&P 500 ETF Trust (SPY)',
    publisher: 'State Street Investment Management',
    url: 'https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy',
    published: '2026-12-03',
    accessed: '2026-12-06',
    note: 'Expense ratio, 30-day median spread and performance against the S&P 500 as of October 31, 2026.',
  },
  // mercados-e-indices, etfs
  STOCKANALYSIS_QQQ: {
    id: 'stockanalysis-qqq',
    short: 'stockanalysis QQQ',
    title: 'Invesco QQQ Trust, Series 1 (QQQ)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/qqq/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Aggregator; not checked against the issuer’s prospectus. The 0.18% expense ratio is still to be confirmed.',
  },
  // mercados-e-indices, etfs
  MSCI_EM_FICHA: {
    id: 'msci-em-ficha',
    short: 'MSCI EM',
    title: 'MSCI Emerging Markets Index (USD): index factsheet',
    publisher: 'MSCI',
    url: 'https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Gross and net returns for 2025 and the weight of each country.',
  },
  // mercados-e-indices, portafolio, gestion-de-riesgo
  LAZYPORTFOLIO_SPY: {
    id: 'lazyportfolio-spy',
    short: 'Lazy Portfolio (SPY)',
    title: 'SPDR S&P 500 ETF Trust (SPY): historical returns and drawdowns',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/spdr-sp-500-spy/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Data aggregator. Month-end total return, in dollars.',
  },
  // mercados-e-indices, gestion-de-riesgo
  LAZYPORTFOLIO_QQQ: {
    id: 'lazyportfolio-qqq',
    short: 'Lazy Portfolio (QQQ)',
    title: 'Invesco QQQ Trust (QQQ): historical returns and drawdowns',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/invesco-qqq-trust-qqq/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Data aggregator. Month-end total return, in dollars.',
  },
  // etfs, backtesting
  ISHARES_IVV: {
    id: 'ishares-ivv',
    short: 'iShares IVV',
    title: 'iShares Core S&P 500 ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Expense ratio, inception date and 30-day median spread.',
  },
  // etfs, bonos
  ISHARES_AGG: {
    id: 'ishares-agg',
    short: 'iShares AGG',
    title: 'iShares Core U.S. Aggregate Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239458/ishares-core-total-us-bond-market-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  // bonos, reversion-y-pares
  FED_OPERACIONES_MERCADO_ABIERTO: {
    id: 'fed-operaciones-mercado-abierto',
    short: 'Federal Reserve',
    title: 'Open Market Operations: changes in the federal funds target range',
    publisher: 'Board of Governors of the Federal Reserve System',
    url: 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',
    published: '2026-09-17',
    accessed: '2026-12-06',
    note: 'The dates are the effective dates, the day after each decision.',
  },
  // bonos, gestion-de-riesgo
  LAZYPORTFOLIO_BND: {
    id: 'lazyportfolio-bnd',
    short: 'Lazy Portfolio (BND)',
    title:
      'Vanguard Total Bond Market ETF (BND): historical returns and drawdowns',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/vanguard-total-bond-market-bnd/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Data aggregator. Month-end total return, in dollars.',
  },
  // analisis-tecnico, estrategias, backtesting
  BAJGROWICZ_SCAILLET_2012: {
    id: 'bajgrowicz-scaillet-2012',
    short: 'Bajgrowicz and Scaillet',
    title:
      'Technical trading revisited: False discoveries, persistence tests, and transaction costs',
    publisher: 'Journal of Financial Economics, 106(3), 473–491',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:106:y:2012:i:3:p:473-491',
    published: '2012',
    accessed: '2026-12-06',
    note: 'Abstract of the article on EconPapers. Dow Jones Industrial Average, daily data from 1897 to 2011.',
  },
  // analisis-tecnico, estrategias, gestion-de-riesgo
  OSLER_2003: {
    id: 'osler-2003',
    short: 'Osler',
    title:
      'Currency orders and exchange rate dynamics: An explanation for the predictive success of technical analysis',
    publisher: 'The Journal of Finance, 58(5), 1791–1819',
    url: 'https://ideas.repec.org/a/bla/jfinan/v58y2003i5p1791-1819.html',
    published: '2003',
    accessed: '2026-12-06',
    note: 'Order book of a large bank in the foreign exchange market. The author does not claim to have proven causality.',
  },
  // analisis-tecnico, estrategias
  HURST_OOI_PEDERSEN_2017: {
    id: 'hurst-ooi-pedersen-2017',
    short: 'Hurst et al.',
    title: 'A century of evidence on trend-following investing',
    publisher: 'The Journal of Portfolio Management, 44(1)',
    url: 'https://www.aqr.com/Insights/Research/Journal-Article/A-Century-of-Evidence-on-Trend-Following-Investing',
    published: '2017',
    accessed: '2026-12-06',
    note: 'Simulation over 67 markets, from 1880 to 2016, by an asset manager that sells the strategy.',
  },
  // analisis-tecnico, estrategias, reversion-y-pares
  MCLEAN_PONTIFF_2016: {
    id: 'mclean-pontiff-2016',
    short: 'McLean and Pontiff',
    title: 'Does academic research destroy stock return predictability?',
    publisher: 'The Journal of Finance, 71(1)',
    url: 'https://ivey.uwo.ca/media/3775549/pontiff.pdf',
    published: '2016',
    accessed: '2026-12-06',
    note: '97 published predictors for U.S. stocks. Theoretical portfolios, before costs.',
  },
  // analisis-tecnico, tendencia-y-momentum
  TRANSTREND_SG_TREND_INDEX: {
    id: 'transtrend-sg-trend-index',
    short: 'Transtrend',
    title: 'Description of the SG Trend Index',
    publisher: 'Transtrend',
    url: 'https://transtrend.com/en/strategies/dtp/description-indices/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Undated page; the month it was consulted is given. The title is a description. Explains how the index is put together.',
  },
  // analisis-tecnico, tendencia-y-momentum
  ALTERNATIVES_WATCH_SG_TREND_2025_S1: {
    id: 'alternatives-watch-sg-trend-2025-s1',
    short: 'Alternatives Watch',
    title:
      'Loss of the Société Générale trend-following fund index in the first half of 2025',
    publisher: 'Alternatives Watch',
    url: 'https://www.alternativeswatch.com/2025/07/01/trend-following-hedge-funds-loss-h1-societe-generale-index/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Secondary source (trade press); the title is a description. The index’s result in 2024, given as approximate, and for 2025 through June 26.',
  },
  // analisis-tecnico, tendencia-y-momentum
  FULCRUM_SG_TREND_2025: {
    id: 'fulcrum-sg-trend-2025',
    short: 'Fulcrum',
    title: '2025 review of a multi-asset trend strategy',
    publisher: 'Fulcrum Asset Management',
    url: 'https://fulcrumasset.com/insights/investment-insights/fulcrum-multi-asset-trend-mat-2025/',
    published: '2025',
    accessed: '2026-12-06',
    note: 'Secondary source: written by a manager of trend-following funds, not by the index provider, and the figure is given as approximate. The title is a description; the date gives the year the figure refers to.',
  },
  // analisis-tecnico, tendencia-y-momentum
  TOP_TRADERS_UNPLUGGED_SG_TREND_2026_11: {
    id: 'top-traders-unplugged-sg-trend-2026-11',
    short: 'Top Traders Unplugged',
    title: 'Weekly review of trend-following funds as of November 27, 2026',
    publisher: 'Top Traders Unplugged',
    url: 'https://www.toptradersunplugged.com/trend-following-week-in-review-november-27-2026/',
    published: '2026-11-27',
    accessed: '2026-12-06',
    note: 'Secondary source: a weekly review that repeats the provisional Société Générale estimate for the current year. The title is a description.',
  },
  // analisis-tecnico, estrategias, backtesting
  CFTC_REGLA_4_41: {
    id: 'cftc-regla-4-41',
    short: 'CFTC',
    title: '17 CFR 4.41, simulated or hypothetical results',
    publisher:
      'Commodity Futures Trading Commission, via the Legal Information Institute',
    url: 'https://www.law.cornell.edu/cfr/text/17/4.41',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Text in force on the day it was checked.',
  },
  // analisis-tecnico, estrategias
  BARBER_LEE_LIU_ODEAN_2014: {
    id: 'barber-lee-liu-odean-2014',
    short: 'Barber et al.',
    title: 'The cross-section of speculator skill: Evidence from day trading',
    publisher: 'Journal of Financial Markets, 18, 1–24',
    url: 'https://econpapers.repec.org/RePEc:eee:finmar:v:18:y:2014:i:c:p:1-24',
    published: '2014',
    accessed: '2026-12-06',
    note: 'All day traders on the Taiwan Stock Exchange, from 1992 to 2006.',
  },
  // analisis-tecnico, estrategias, gestion-de-riesgo, bots-de-trading
  SUGEVAL_ADVERTENCIA_FOREX_2018: {
    id: 'sugeval-advertencia-forex-2018',
    short: 'SUGEVAL',
    title: 'Advertencia al público sobre las inversiones en FOREX',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/content/dam/sugeval/informacion-para-inversionistas/documentos-alertas/comunicado-forex.pdf',
    published: '2018-11-22',
    accessed: '2026-12-06',
  },
  // analisis-tecnico, estrategias, gestion-de-riesgo
  SUGEVAL_PLATAFORMAS_EDUCACION_2021: {
    id: 'sugeval-plataformas-educacion-2021',
    short: 'SUGEVAL',
    title:
      'Advertencia sobre plataformas de educación que podrían apelar al ahorro del público',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/content/dam/sugeval/informacion-para-inversionistas/documentos-alertas/advertencias-sobre-plataformas-de-educacion.pdf',
    published: '2021-07-06',
    accessed: '2026-12-06',
  },
  // estrategias, gestion-de-riesgo
  BARBER_ODEAN_2000: {
    id: 'barber-odean-2000',
    short: 'Barber and Odean',
    title:
      'Trading Is Hazardous to Your Wealth: The Common Stock Investment Performance of Individual Investors',
    publisher: 'Journal of Finance, 55(2), 773–806',
    url: 'https://econpapers.repec.org/RePEc:bla:jfinan:v:55:y:2000:i:2:p:773-806',
    published: '2000',
    accessed: '2026-12-06',
    note: 'Figures from the published abstract. A single broker, with 1990s commissions.',
  },
  // estrategias, bots-de-trading
  FINRA_AVISO_26_10: {
    id: 'finra-aviso-26-10',
    short: 'FINRA',
    title: 'Regulatory Notice 26-10',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/rules-guidance/notices/26-10',
    published: '2026-04-20',
    accessed: '2026-12-06',
    note: 'Eliminates the pattern day trader designation and its $25,000 minimum equity. In effect from June 4, 2026; brokers have until October 20, 2027, to apply it.',
  },
  // estrategias, gestion-de-riesgo
  FINRA_RULE_4210: {
    id: 'finra-rule-4210',
    short: 'FINRA',
    title: 'Rule 4210. Margin Requirements',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210',
    published: '2026-06-04',
    accessed: '2026-12-06',
    note: 'Text in force since June 4, 2026. Maintenance of 25% of market value on long positions and minimum equity of $2,000 to buy on margin.',
  },
  // estrategias, gestion-de-riesgo, bots-de-trading
  IG_CARGOS_REINO_UNIDO: {
    id: 'ig-cargos-reino-unido',
    short: 'IG',
    title: 'IG charges and fees on its UK site',
    publisher: 'IG Group',
    url: 'https://www.ig.com/uk/charges',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Risk warning read that day: 70% of retail accounts lose money with spread bets and CFDs from this provider. The same page describes the guaranteed stop premium.',
  },
  // estrategias, gestion-de-riesgo
  ESMA_CFD_2018: {
    id: 'esma-cfd-2018',
    short: 'ESMA',
    title:
      'Product intervention measures on CFDs and binary options for retail clients (press release)',
    publisher: 'European Securities and Markets Authority',
    url: 'https://www.esma.europa.eu/node/84933',
    published: '2018-03-27',
    accessed: '2026-12-06',
    note: 'Leverage caps from 30:1 to 2:1, closing of positions at 50% of the required margin, and negative balance protection. National regulators later adopted the measures permanently.',
  },
  // estrategias, gestion-de-riesgo, bots-de-trading
  CMC_MARKETS_AVISO_REINO_UNIDO: {
    id: 'cmc-markets-aviso-reino-unido',
    short: 'CMC Markets',
    title: 'Risk warning on the CMC Markets UK site',
    publisher: 'CMC Markets',
    url: 'https://www.cmcmarkets.com/en-gb/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Risk warning read that day: 69% of retail accounts lose money.',
  },
  // estrategias, gestion-de-riesgo, bots-de-trading
  SAXO_AVISO_REINO_UNIDO: {
    id: 'saxo-aviso-reino-unido',
    short: 'Saxo',
    title: 'Risk warning on the Saxo UK site',
    publisher: 'Saxo',
    url: 'https://www.home.saxo/en-gb',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Risk warning read that day: 61% of retail accounts lose money.',
  },
  // estrategias, gestion-de-riesgo, bots-de-trading
  XTB_AVISO: {
    id: 'xtb-aviso',
    short: 'XTB',
    title: 'Risk warning on the XTB UK site',
    publisher: 'XTB',
    url: 'https://www.xtb.com/en',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Risk warning from XTB Limited, the UK subsidiary, read that day: 78% of retail accounts lose money with CFDs from this provider.',
  },
  // estrategias, gestion-de-riesgo
  CNMV_CFD_2017: {
    id: 'cnmv-cfd-2017',
    short: 'CNMV',
    title: 'Comunicación de la CNMV sobre los contratos por diferencias (CFD)',
    publisher: 'Comisión Nacional del Mercado de Valores (Spain)',
    url: 'https://www.merca2.es/wp-content/uploads/2017/09/ComunicacionCFD_ES.pdf',
    published: '2017',
    accessed: '2026-12-06',
    note: 'Read in a copy of the statement hosted by a news outlet. Data from January 1, 2015, to September 30, 2016.',
  },
  // bitcoin-y-cripto, bots-de-trading
  BINANCE_P2P_COLONES: {
    id: 'binance-p2p-colones',
    short: 'Binance',
    title: 'USDT P2P market in colones',
    publisher: 'Binance',
    url: 'https://p2p.binance.com/en/trade/all-payments/USDT?fiat=CRC',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Sell listings between ₡447.50 and ₡471.00 per USDT.',
  },
  // bitcoin-y-cripto, backtesting, bots-de-trading
  BINANCE_COMISIONES: {
    id: 'binance-comisiones',
    short: 'Binance',
    title: 'Spot trading fees',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/fee/trading',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  // bitcoin-y-cripto, backtesting, bots-de-trading
  KRAKEN_COMISIONES: {
    id: 'kraken-comisiones',
    short: 'Kraken',
    title: 'Kraken Pro: fees',
    publisher: 'Kraken',
    url: 'https://www.kraken.com/pro/fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  // tendencia-y-momentum, reversion-y-pares
  ISHARES_MTUM: {
    id: 'ishares-mtum',
    short: 'iShares MTUM',
    title: 'iShares MSCI USA Momentum Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/251614/ishares-msci-usa-momentum-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Expense ratio, net assets as of December 4, 2026, inception date, number of holdings and NAV return in 2026 through December 3.',
  },
  // backtesting, bots-de-trading
  TRADINGVIEW_PRECIOS: {
    id: 'tradingview-precios',
    short: 'TradingView, pricing',
    title: 'Pricing',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pricing/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Monthly prices with annual billing; prices with monthly billing were not shown.',
  },
  // backtesting, bots-de-trading
  NYSE_HORARIO_2026: {
    id: 'nyse-horario-2026',
    short: 'NYSE',
    title: 'Holidays and Trading Hours',
    publisher: 'New York Stock Exchange',
    url: 'https://www.nyse.com/markets/hours-calendars',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Core trading session and 2026 holidays.',
  },
  // backtesting, bots-de-trading
  TIMEANDDATE_NUEVA_YORK_2026: {
    id: 'timeanddate-nueva-york-2026',
    short: 'timeanddate.com',
    title: '2026 time changes in New York',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/change/usa/new-york',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Reference site, not an official source. The title is a description.',
  },
  // backtesting, bots-de-trading
  QUANTCONNECT_PRECIOS: {
    id: 'quantconnect-precios',
    short: 'QuantConnect, pricing',
    title: 'Pricing',
    publisher: 'QuantConnect',
    url: 'https://www.quantconnect.com/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026, also in its Markdown version. Prices in dollars.',
  },
  // bots-de-trading, ia-y-agentes
  EL_OBSERVADOR_SUPERVISION_IA_2026_06_15: {
    id: 'el-observador-supervision-ia-2026-06-15',
    short: 'El Observador',
    title:
      'Supervisión bursátil se prepara para el auge de la inteligencia artificial en las inversiones',
    publisher: 'El Observador',
    url: 'https://observador.cr/supervision-bursatil-se-prepara-para-el-auge-de-la-inteligencia-artificial-en-las-inversiones/',
    published: '2026-06-15',
    accessed: '2026-12-07',
    note: 'Press source. Attributes to SUGEVAL the principle of “same activity, same risk, same regulation” and does not mention any SUGEVAL rule of its own on AI.',
  },
} satisfies Record<string, Source>
