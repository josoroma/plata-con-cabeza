import type {
  BrokerEntry,
  CriterionFilter,
  DecisionAnswers,
  DecisionQuestion,
  DomicileOption,
  EntityKind,
  EstateBracket,
  EstateFieldId,
  EvidenceGroup,
  EvidenceLevel,
  FundDomicile,
  FxFieldId,
  FxStart,
  GuaranteeFieldId,
  InvestmentOption,
  NetReturnFieldId,
  OriginFilter,
  ProductProfile,
  WireFieldId,
  WireSchedule,
} from '@/app/(es)/costa-rica/types'
import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'costa-rica'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'supervision', title: 'Quién vigila cada producto' },
  { id: 'menu-local', title: 'Lo que se compra sin salir del país' },
  { id: 'proteccion', title: 'Qué lo protege si la entidad quiebra' },
  { id: 'exterior', title: 'Quién le abre una cuenta afuera y cuánto cuesta' },
  { id: 'impuestos', title: 'Qué cobra cada país sobre su ganancia' },
  { id: 'moneda', title: 'El tipo de cambio entra en el resultado' },
  { id: 'comparacion', title: 'Ningún camino gana en todo' },
  { id: 'repaso', title: 'Repaso' },
]

/* Sources shared with other lessons keep their id and data exactly. */
export const SOURCES = {
  SUGEF_LISTA: {
    id: 'sugef-lista-entidades',
    short: 'SUGEF',
    title: 'Lista de entidades supervisadas por la SUGEF',
    publisher: 'Superintendencia General de Entidades Financieras',
    url: 'https://www.sugef.fi.cr/entidades_supervisadas/lista_entidades_supervisadas_por_SUGEF.aspx',
    published: '2026-10-08',
    accessed: '2026-12-06',
    note: 'Página con la lista en PDF fechados; la actualización más reciente es del 8 de octubre de 2026. El PDF no se pudo abrir.',
  },
  SUGEF_INICIO: {
    id: 'sugef-inicio',
    short: 'SUGEF',
    title: 'Superintendencia General de Entidades Financieras',
    publisher: 'Superintendencia General de Entidades Financieras',
    url: 'https://www.sugef.fi.cr/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Solo mostraba la inscripción por los artículos 15 y 15 bis de la Ley 7786, sin una lista de proveedores de activos virtuales.',
  },
  EF_SUGEF_2021: {
    id: 'el-financiero-sugef-alerta-2021',
    short: 'El Financiero',
    title: 'SUGEF alerta sobre engaños de personas o empresas…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/sugef-alerta-sobre-enganos-de-personas-o-empresas/W7B5SFIJMZDJXNPLFJNXIV2OIA/story/',
    published: '2021-06',
    accessed: '2026-12-06',
    note: 'Comunicado de la SUGEF del 17 de junio de 2021: quién puede captar ahorro y qué significa la inscripción por los artículos 15 y 15 bis de la Ley 7786.',
  },
  SUGEVAL_INICIO: {
    id: 'sugeval-inicio',
    short: 'SUGEVAL',
    title: 'Superintendencia General de Valores',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Enlaces al Registro Nacional de Valores e Intermediarios (RNVI).',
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
  SUPEN_INICIO: {
    id: 'supen-inicio',
    short: 'SUPEN',
    title: 'Superintendencia de Pensiones',
    publisher: 'Superintendencia de Pensiones',
    url: 'https://www.supen.fi.cr/',
    published: '2026-10-29',
    accessed: '2026-12-06',
    note: 'Página actualizada el 29 de octubre de 2026: regímenes y operadoras que supervisa.',
  },
  SUGESE_INICIO: {
    id: 'sugese-inicio',
    short: 'SUGESE',
    title: 'Superintendencia General de Seguros',
    publisher: 'Superintendencia General de Seguros',
    url: 'https://www.sugese.fi.cr/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026: aseguradoras, intermediarios, pólizas registradas y alerta al consumidor.',
  },
  BCCR_TPM_2026_11: {
    id: 'bccr-tpm-2026-11',
    short: 'BCCR, política monetaria',
    title:
      'Por unanimidad, la Junta Directiva del BCCR acordó reducir la Tasa de Política Monetaria en 25 puntos base para ubicarla en 2,75% anual',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/noticias/comunicados-de-prensa/por-unanimidad-la-junta-directiva-del-bccr-acordo-reducir-la-tasa-de-politica-monetaria-en-25-puntos-base-para-ubicarla-en-2,75-porciento-anual.html',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'Meta de inflación de 3%.',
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
  BCCR_FGD: {
    id: 'bccr-fgd',
    short: 'BCCR, FGD',
    title: 'Fondo de Garantía de Depósitos',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/fondo-garantia-depositos.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación; el tope y las entidades cubiertas son los que mostraba en diciembre de 2026.',
  },
  EF_FGD_2024: {
    id: 'el-financiero-fgd-2024',
    short: 'El Financiero',
    title: '¿Qué es el Fondo de Garantía de Depósitos y cómo…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/que-es-el-fondo-de-garantia-de-depositos-y-como/SDSPBR2EDVDE7KTFPFXMTVAY2A/story/',
    published: '2024-05-22',
    accessed: '2026-12-06',
    note: 'Garantía estatal de los bancos comerciales del Estado.',
  },
  OBSERVADOR_FGD_2021: {
    id: 'el-observador-fgd-2021',
    short: 'El Observador',
    title:
      'Ahorros de costarricenses estarán protegidos hasta ₡6 millones en 41 entidades financieras de Costa Rica',
    publisher: 'El Observador',
    url: 'https://observador.cr/ahorros-de-costarricenses-estaran-protegidos-hasta-6-millones-en-41-entidades-financieras-de-costa-rica/',
    published: '2021-09-30',
    accessed: '2026-12-06',
    note: 'Inicio de la cobertura en 2021; los valores y los fondos de inversión quedan fuera.',
  },
  EF_FGD_2026: {
    id: 'el-financiero-fgd-2026-04',
    short: 'El Financiero',
    title: 'Fondo de Garantía de Depósitos tardaría 50 años en…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/fondo-de-garantia-de-depositos-tardaria-50-anos-en/6EUCEGFYFNAMNIMZBM2VANOYCI/story/',
    published: '2026-04-29',
    accessed: '2026-12-06',
    note: 'Patrimonio del fondo al cierre de 2025 y meta legal de 5% de los depósitos garantizados.',
  },
  EF_COOPESERVIDORES_2024: {
    id: 'el-financiero-coopeservidores-2024',
    short: 'El Financiero',
    title: 'Coopeservidores: 13 respuestas para entender qué ha…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/coopeservidores-13-respuestas-para-entender-que-ha/GDAAPQZWAREUVD76SAEVK4S524/story/',
    published: '2024-08-08',
    accessed: '2026-12-06',
    note: 'Fechas de la intervención y de los reembolsos; el capital social no está cubierto.',
  },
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
  SEMANARIO_FGD_2024: {
    id: 'semanario-fgd-2024-10',
    short: 'Semanario Universidad',
    title:
      'Conassif evitó resolver proceso de quiebra en Coopeservidores y Desyfin…',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/conassif-evito-resolver-proceso-de-quiebra-en-coopeservidores-y-desyfin-y-con-ello-limito-uso-de-fondos-de-garantias/',
    published: '2024-10-23',
    accessed: '2026-12-06',
    note: 'Recursos del FGD que quedaron sin usar en las dos resoluciones.',
  },
  EF_DESYFIN_2025: {
    id: 'el-financiero-desyfin-2025',
    short: 'El Financiero',
    title: 'Caso Desyfin: vea cuánto dinero se le devolverá a…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/caso-desyfin-vea-cuanto-dinero-se-le-devolvera-a/F2VL2Y54SRBMFFJ5EZLLEH4NTA/story/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Plan de devolución anunciado el 1 de julio de 2025.',
  },
  EF_CDP_COLONES_2026_08: {
    id: 'el-financiero-cdp-colones-2026-08',
    short: 'El Financiero',
    title: 'CDP en colones a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-colones-a-agosto-esto-pagan-14-entidades/QKZ4IOUXJJHZXOCI2PIXGZ4M4Q/story/',
    published: '2026-08-18',
    accessed: '2026-12-06',
    note: 'Tasa pasiva negociada neta por grupo de entidades al cierre de julio de 2026.',
  },
  EF_CDP_DOLARES_2026_08: {
    id: 'el-financiero-cdp-dolares-2026-08',
    short: 'El Financiero',
    title: 'CDP en dólares a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-dolares-a-agosto-esto-pagan-14-entidades/FC2MA4U2TRB5LOTERIP27DMYKE/story/',
    published: '2026-08-20',
    accessed: '2026-12-06',
    note: 'Solo se usan los montos mínimos por entidad.',
  },
  NACION_CDP_COLONES_2026_05: {
    id: 'la-nacion-cdp-colones-2026-05',
    short: 'La Nación',
    title: 'CDP en colones: conozca cuánto pagan 13 entidades',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cdp-en-colones-conozca-cuanto-pagan-13-entidades/TDMUZXH7GNDFTL7M6AETHLUAEI/story/',
    published: '2026-05-05',
    accessed: '2026-12-06',
    note: 'La cancelación anticipada depende de cada entidad.',
  },
  BAC_CDP: {
    id: 'bac-cdp',
    short: 'BAC',
    title: 'Certificado de depósito a plazo',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/landing/certificado-de-deposito-plazo',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazos, pago de intereses y cancelación anticipada.',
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
  CHACON_FONDOS: {
    id: 'chacon-fondos-cr-2026',
    short: 'Chacón',
    title: 'Retos de los fondos de inversión en Costa Rica',
    publisher: 'Presentación de Víctor Chacón en FIMVA',
    url: 'https://www.bcv.hn/wp-content/uploads/2026/07/Victor-Chacon-Fondos-CR-final_pdf.pdf',
    published: '2026-06-25',
    accessed: '2026-12-06',
    note: 'Cifras de la industria a marzo de 2026.',
  },
  POPULAR_SAFI_INFORME: {
    id: 'popular-safi-informe-2025-t4',
    short: 'Popular SAFI',
    title:
      'Fondo de Inversión Mercado de Dinero Dólares: informe trimestral al 31 de diciembre de 2025',
    publisher: 'Popular Sociedad de Fondos de Inversión',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/01/02.-INFORME-TRIMESTRAL-MD.pdf',
    published: '2025-12-31',
    accessed: '2026-12-06',
  },
  EF_INMOBILIARIOS_2025: {
    id: 'el-financiero-fondos-inmobiliarios-2025-10',
    short: 'El Financiero',
    title: 'Quiere invertir en fondos inmobiliarios: estos son…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/quiere-invertir-en-fondos-inmobiliarios-estos-son/BVKDIZOPZJAG5NZIWLJLHUJ4BA/story/',
    published: '2025-10-14',
    accessed: '2026-12-06',
    note: 'Montos mínimos, rendimiento líquido a 12 meses y salida por el mercado secundario.',
  },
  NACION_BCR_SAFI_2026: {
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
  HACIENDA_TESORO_DIRECTO: {
    id: 'hacienda-tesoro-directo',
    short: 'Hacienda',
    title: 'Tesoro Directo',
    publisher: 'Ministerio de Hacienda',
    url: 'https://www.hacienda.go.cr/docs/TesoroDirecto.pdf',
    published: '2025-09-04',
    accessed: '2026-12-06',
    note: 'Ficha con requisitos, mínimos y condiciones. La fecha es la de las tasas que muestra el documento.',
  },
  CENTRAL_DIRECTO_GUIA: {
    id: 'bccr-central-directo-guia-2026',
    short: 'BCCR, Central Directo',
    title: 'Guía general Central Directo: invertir',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.centraldirecto.fi.cr/Sitio/CentralDirecto/Guias/Guia_del_Inversionista.pdf',
    published: '2026',
    accessed: '2026-12-06',
  },
  BNV_FAQ: {
    id: 'bnv-preguntas-frecuentes',
    short: 'BNV',
    title: 'Preguntas frecuentes',
    publisher: 'Bolsa Nacional de Valores',
    url: 'https://www.bolsacr.com/inversionistas/preguntas-frecuentes',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  BNV_PUESTOS: {
    id: 'bnv-puestos-autorizados',
    short: 'BNV',
    title: 'Puestos autorizados',
    publisher: 'Bolsa Nacional de Valores',
    url: 'https://mabdigital.bolsacr.com/bolsa/puestos-autorizados',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Página sin fecha (© 2026) con 16 puestos de bolsa.',
  },
  EF_PUESTOS_2025: {
    id: 'el-financiero-puestos-de-bolsa-2025',
    short: 'El Financiero',
    title: 'Industria de puestos de bolsa: mayoría de…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/industria-de-puestos-de-bolsa-mayoria-de/72CKOC3V6FEZ7MWBCXOPCWRNDU/story',
    published: '2025-04-02',
    accessed: '2026-12-06',
    note: 'Los puestos cobran una comisión por cada compra o venta; esas comisiones fueron 40,6% de los ingresos de la industria en 2024.',
  },
  EF_APPS_2026_07: {
    id: 'el-financiero-apps-para-invertir-2026-07',
    short: 'El Financiero',
    title: 'Cómo funcionan las apps para invertir en Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/como-funcionan-las-apps-para-invertir-en/INQADBFTMJE7FPYKLETB3Y2UQQ/story/',
    published: '2026-07-08',
    accessed: '2026-12-06',
  },
  NACION_ROP_2025: {
    id: 'la-nacion-rop-2025-03',
    short: 'La Nación',
    title: 'ROP: le contamos qué es, cómo funciona y cuándo…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/rop-le-contamos-que-es-como-funciona-y-cuando/SQI63DCZRRCMNBESVAQT7MNVRM/story/',
    published: '2025-03-28',
    accessed: '2026-12-06',
    note: 'Aporte al ROP y forma de pago al pensionarse.',
  },
  NACION_COMISION_ROP_2025: {
    id: 'la-nacion-comision-rop-2025-11',
    short: 'La Nación',
    title: '¿Cuánto pesa la comisión que cobran las operadoras…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cuanto-pesa-la-comision-que-cobran-las-operadoras/4D3A4GL2R5EFXATU7GFNBPNVBA/story/',
    published: '2025-11-07',
    accessed: '2026-12-06',
    note: 'Comisión del ROP y estimación de la SUPEN sobre la composición del saldo final.',
  },
  EF_COMISIONES_PENSIONES_2024: {
    id: 'el-financiero-comisiones-pensiones-2024',
    short: 'El Financiero',
    title: 'FCL y ROP: cuánto le cobra su operadora de…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/fcl-y-rop-cuanto-le-cobra-su-operadora-de/RXUKSUJ5PZBA5FOTX67UZ3CK4A/story',
    published: '2024-07-06',
    accessed: '2026-12-06',
    note: 'Comisión del FCL: 2% anual sobre el saldo (1,97% en la OPC CCSS).',
  },
  POPULAR_PENSIONES_2026_01: {
    id: 'popular-pensiones-comparativo-2026-01',
    short: 'Popular Pensiones',
    title: 'Comparativo de rendimientos y comisiones, enero 2026',
    publisher: 'Popular Pensiones',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/02/Comparativo-de-Rendimientos-y-Comisiones-ENERO-2026.pdf',
    published: '2026-01-31',
    accessed: '2026-12-06',
    note: 'Rendimiento nominal anualizado del ROP, promedio del sistema, al 31 de enero de 2026.',
  },
  BAC_PENSION_OBLIGATORIA: {
    id: 'bac-pension-obligatoria',
    short: 'BAC',
    title: 'Pensión obligatoria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-obligatoria',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Aporte al FCL y condiciones de retiro.',
  },
  BAC_PENSION_VOLUNTARIA: {
    id: 'bac-pension-voluntaria',
    short: 'BAC',
    title: 'Pensión complementaria voluntaria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-complementaria-voluntaria',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Página informativa de la operadora sobre el incentivo del artículo 71 de la Ley 7983. La página no trae fecha de publicación.',
  },
  TELETICA_PENSION_VOLUNTARIA_2026: {
    id: 'teletica-pension-voluntaria-2026',
    short: 'Teletica',
    title: 'Solo 5% de cotizantes de CCSS ahorra para pensión voluntaria…',
    publisher: 'Teletica',
    url: 'https://www.teletica.com/amp/calle-7/solo-5-de-cotizantes-de-ccss-ahorra-para-pension-voluntaria-vale-la-pena-hacerlo_412737',
    published: '2026-07-02',
    accessed: '2026-12-06',
    note: 'Aportes desde ₡5 000 al mes.',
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
  IBKR_COMISIONES_EUROPA: {
    id: 'ibkr-comisiones-acciones-europa',
    short: 'IBKR, Europa',
    title: 'Commissions: stocks, ETFs and warrants, Europe',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php?region=europe',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Solo se leyeron las filas de Austria, Bélgica y las bolsas bálticas.',
  },
  IBKR_CAMBIO_DE_MONEDA: {
    id: 'ibkr-comisiones-cambio-de-moneda',
    short: 'IBKR, cambio',
    title: 'Commissions: spot currencies',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-spot-currencies.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  IBKR_OTROS_CARGOS: {
    id: 'ibkr-otros-cargos',
    short: 'IBKR, cargos',
    title: 'Other fees',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/other-fees.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Dos retiros gratis por mes calendario; después, 10 dólares por transferencia en dólares.',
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
  HAPI_COMISIONES: {
    id: 'hapi-comisiones',
    short: 'Hapi',
    title: "What are Hapi's commissions and fees?",
    publisher: 'Hapi',
    url: 'https://help.hapi.trade/en/articles/8976002-what-are-hapi-s-commissions-and-fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Incluye un método de depósito específico para Costa Rica.',
  },
  SCHWAB_APERTURA: {
    id: 'schwab-internacional-apertura',
    short: 'Schwab',
    title: 'Schwab One International: apertura de cuenta',
    publisher: 'Charles Schwab',
    url: 'https://international.schwab.com/open-account-intro',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Costa Rica aparece en el selector de país, lo que no confirma que la cuenta se apruebe.',
  },
  SCHWAB_CUENTA: {
    id: 'schwab-internacional-cuenta',
    short: 'Schwab',
    title: 'Schwab One International: cuenta de corretaje',
    publisher: 'Charles Schwab',
    url: 'https://international.schwab.com/us-investing-brokerage-account',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Depósito mínimo, comisiones, cargo por transferencia saliente y registro ante la SEC. Título descrito en español.',
  },
  ETORO_ENTIDADES: {
    id: 'etoro-entidades',
    short: 'eToro',
    title: 'Entidades de eToro y su regulación',
    publisher: 'eToro',
    url: 'https://www.etoro.com/customer-service/regulation-license/entities/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Cinco entidades; la de Seychelles no ofrece fondo de compensación. La página no dice qué países atiende cada una. Título descrito en español.',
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
  FIRSTRADE_PAISES: {
    id: 'firstrade-cuenta-internacional',
    short: 'Firstrade',
    title: 'What do I need to open an international account?',
    publisher: 'Firstrade',
    url: 'https://help.firstrade.info/en/articles/9268315-what-do-i-need-to-open-an-international-account',
    published: '2026-05-07',
    accessed: '2026-12-06',
    note: 'Lista de 27 países y regiones aceptados.',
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
  SIPC: {
    id: 'sipc-que-protege',
    short: 'SIPC',
    title: 'What SIPC Protects',
    publisher: 'Securities Investor Protection Corporation',
    url: 'https://www.sipc.org/for-investors/what-sipc-protects',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Hasta 500 000 dólares por cliente, de los cuales 250 000 pueden ser efectivo. No exige que el cliente resida en Estados Unidos.',
  },
  WISE_BNCR: {
    id: 'wise-transferencias-bncr',
    short: 'Wise',
    title: 'Transferencias internacionales con el Banco Nacional de Costa Rica',
    publisher: 'Wise',
    url: 'https://wise.com/cr/blog/transferencias-internacionales-banco-nacional-costa-rica',
    published: '2024-10-11',
    accessed: '2026-12-06',
    note: 'Fuente secundaria que cita el tarifario del banco, revisado el 11 de octubre de 2024. Sirve solo como referencia del orden de magnitud.',
  },
  BAC_RECIBIR: {
    id: 'bac-transferencias-recibir',
    short: 'BAC',
    title: 'Recibir transferencias internacionales',
    publisher: 'BAC Credomatic',
    url: 'https://ayuda.baccredomatic.com/transferencias_bancarias/recibir_dinero/recibir-transferencias-internacionales?country=es-cr',
    published: '2026-11-19',
    accessed: '2026-12-06',
    note: 'Centro de ayuda; página actualizada el 19 de noviembre de 2026.',
  },
  BAC_ENVIAR: {
    id: 'bac-transferencias-enviar',
    short: 'BAC',
    title: 'Hacer transferencias internacionales',
    publisher: 'BAC Credomatic',
    url: 'https://ayuda.baccredomatic.com/transferencias_bancarias/enviar_dinero/hacer-transferencias-internacionales?country=es-cr',
    published: '2026-11-19',
    accessed: '2026-12-06',
    note: 'Centro de ayuda; página actualizada el 19 de noviembre de 2026. No muestra el monto de la comisión.',
  },
  LEY_9635: {
    id: 'ley-9635',
    short: 'Ley 9635',
    title:
      'Ley de Fortalecimiento de las Finanzas Públicas, Alcance 202 a La Gaceta',
    publisher: 'Imprenta Nacional',
    url: 'https://www.imprentanacional.go.cr/pub/2018/12/04/ALCA202_04_12_2018.pdf',
    published: '2018-12-04',
    accessed: '2026-12-06',
    note: 'Texto original del capítulo XI de la Ley del Impuesto sobre la Renta. No se revisaron reformas posteriores a esos artículos, salvo la Ley 10381.',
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
  ECIJA_TERRITORIALIDAD: {
    id: 'delfino-territorialidad-2024-02',
    short: 'Delfino.cr',
    title: 'Principio de territorialidad tributario en Costa Rica',
    publisher: 'Delfino.cr (columna de Mariela Hernández, ECIJA)',
    url: 'https://delfino.cr/2024/02/principio-de-territorialidad-tributario-en-costa-rica',
    published: '2024-02-22',
    accessed: '2026-12-06',
    note: 'Columna de opinión sobre cómo leía Tributación la territorialidad antes de la Ley 10381.',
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
  NACION_RENTAS_PASIVAS: {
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
  IRS_INTERESES: {
    id: 'irs-intereses-exentos-no-residentes',
    short: 'IRS, intereses exentos',
    title: 'Nontaxable types of interest income for nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/nontaxable-types-of-interest-income-for-nonresident-aliens',
    published: '2026-09-16',
    accessed: '2026-12-06',
  },
  IRS_GANANCIAS: {
    id: 'irs-ganancias-no-residentes',
    short: 'IRS, ganancias',
    title:
      'The taxation of capital gains of nonresident alien students, scholars and employees of foreign governments',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/the-taxation-of-capital-gains-of-nonresident-alien-students-scholars-and-employees-of-foreign-governments',
    published: '2026-07-23',
    accessed: '2026-12-06',
    note: 'Escrita para estudiantes e investigadores, pero enuncia la regla general de los 183 días.',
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
  USC_2105: {
    id: 'usc-26-2105',
    short: '26 USC 2105',
    title: '26 U.S. Code § 2105: Property without the United States',
    publisher: 'Legal Information Institute, Cornell Law School',
    url: 'https://www.law.cornell.edu/uscode/text/26/2105',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Texto vigente: los depósitos bancarios y la deuda con interés de cartera no cuentan como bienes situados en Estados Unidos.',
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
  EF_TIPO_DE_CAMBIO_2022: {
    id: 'el-financiero-tipo-de-cambio-2022',
    short: 'El Financiero',
    title: 'Tipo de cambio cayó 7,01% en 2022…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/tipo-de-cambio-cayo-701-en-2022-la-magnitud-de/JF2LDGIEUZE5NOJGCKZRIC7FQI/story/',
    published: '2023-01-03',
    accessed: '2026-12-06',
    note: 'Promedio ponderado de Monex: cierre de 2021, máximo del 21 de junio de 2022 y cierre de 2022. Prensa: las series del BCCR no se pudieron leer.',
  },
  EF_TIPO_DE_CAMBIO_2023: {
    id: 'el-financiero-tipo-de-cambio-2023',
    short: 'El Financiero',
    title: 'Promedio del tipo de cambio anual fue el menor…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/promedio-del-tipo-de-cambio-anual-fue-el-menor/O34ELJLC75BWZA6JN4V24UMHIE/story/',
    published: '2023-12-31',
    accessed: '2026-12-06',
    note: 'Cierre de Monex en 2023.',
  },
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
  NACION_DOLAR_2026_02: {
    id: 'la-nacion-dolar-2026-02-26',
    short: 'La Nación',
    title: 'Precio del dólar se encamina a cumplir cuatro años…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/precio-del-dolar-se-encamina-a-cumplir-cuatro-anos/5NTJIT3ZWJA3HPSD32JKBD6WSQ/story/',
    published: '2026-02-26',
    accessed: '2026-12-06',
    note: 'Régimen de flotación administrada e intervenciones del BCCR.',
  },
  OBSERVADOR_DOLAR_2026_12: {
    id: 'el-observador-dolar-2026-12-02',
    short: 'El Observador',
    title:
      'Dólar abre diciembre con nuevo mínimo histórico y Monex registra su segundo mayor volumen negociado',
    publisher: 'El Observador',
    url: 'https://observador.cr/dolar-abre-diciembre-con-nuevo-minimo-historico-y-monex-registra-su-segundo-mayor-volumen-negociado/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Promedio de Monex del 2 de enero de 2026.',
  },
  NACION_TIPO_DE_CAMBIO_2026_12: {
    id: 'la-nacion-tipo-de-cambio-2026-12-05',
    short: 'La Nación',
    title: 'Tipo de cambio del dólar cierra a la baja en…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/tipo-de-cambio-del-dolar-cierra-a-la-baja-en/BIL2P6JYRJFLBHKTKFWG7AHAHM/story/',
    published: '2026-12-05',
    accessed: '2026-12-06',
    note: 'Mínimo de Monex del 3 de diciembre de 2026 y precios de ventanilla del 5 de diciembre.',
  },
  CONSORTIUM_10961: {
    id: 'consortium-ley-10961',
    short: 'Consortium Legal',
    title: 'Regulación de activos virtuales en Costa Rica',
    publisher: 'Consortium Legal',
    url: 'https://consortiumlegal.com/2026/06/24/regulacion-activos-virtuales-costa-rica/',
    published: '2026-06-24',
    accessed: '2026-12-06',
    note: 'Publicación en La Gaceta el 19 de junio de 2026, vigencia a los tres meses y alcance de la reforma.',
  },
  LEXLATIN_10961: {
    id: 'lexlatin-ley-10961',
    short: 'LexLatin',
    title:
      'Costa Rica: proveedores de activos virtuales y el cambio de la Ley 10961',
    publisher: 'LexLatin',
    url: 'https://lexlatin.com/opinion/costa-rica-proveedores-activos-virtuales-cambio-ley-10961',
    published: '2026-10-02',
    accessed: '2026-12-06',
  },
  DELFINO_CRIPTO_2026: {
    id: 'delfino-ley-criptoactivos',
    short: 'Delfino.cr',
    title:
      'Asamblea aprueba regulación de criptoactivos contra lavado de dinero',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/05/asamblea-aprueba-regulacion-de-criptoactivos-contra-lavado-de-dinero',
    published: '2026-05',
    accessed: '2026-12-06',
  },
} satisfies Record<string, Source>

/* Terms shared with other lessons keep their id and data exactly. */
export const TERMS = {
  SUPERINTENDENCIA: {
    id: 'superintendencia',
    term: 'Superintendencia',
    definition:
      'Órgano que supervisa un sector financiero. En Costa Rica son cuatro: SUGEF (bancos, financieras, cooperativas y mutuales), SUGEVAL (valores y fondos), SUPEN (pensiones) y SUGESE (seguros).',
  },
  CONASSIF: {
    id: 'conassif',
    term: 'CONASSIF',
    definition:
      'Consejo Nacional de Supervisión del Sistema Financiero. Dirige a las cuatro superintendencias, aprueba sus reglamentos y ordena intervenir una entidad.',
  },
  CDP: {
    id: 'cdp',
    term: 'CDP',
    definition:
      'Certificado de depósito a plazo: la entidad recibe la plata por un plazo fijo y paga un interés pactado.',
  },
  RETENCION_EN_LA_FUENTE: {
    id: 'retencion-en-la-fuente',
    term: 'Retención en la fuente',
    definition:
      'Impuesto que rebaja quien paga un ingreso (el banco, el emisor o el fondo) antes de entregarlo, y que traslada al fisco a nombre de quien lo recibe.',
  },
  SAFI: {
    id: 'safi',
    term: 'SAFI',
    definition:
      'Sociedad administradora de fondos de inversión: la empresa inscrita ante la SUGEVAL que maneja los fondos y cobra una comisión por administrarlos.',
  },
  FONDO_DE_MERCADO_DE_DINERO: {
    id: 'fondo-de-mercado-de-dinero',
    term: 'Fondo de mercado de dinero',
    definition:
      'Fondo de inversión abierto que compra títulos de muy corto plazo y devuelve la plata en uno o dos días.',
  },
  FONDO_CERRADO: {
    id: 'fondo-cerrado',
    term: 'Fondo cerrado',
    definition:
      'Fondo de inversión que no recompra las participaciones. Para salir hay que venderlas en bolsa a otro inversionista, al precio que este ofrezca.',
  },
  TESORO_DIRECTO: {
    id: 'tesoro-directo',
    term: 'Tesoro Directo',
    definition:
      'Canal del Ministerio de Hacienda para que una persona invierta en deuda del Gobierno sin intermediario, por medio de Central Directo, la plataforma del Banco Central.',
  },
  PUESTO_DE_BOLSA: {
    id: 'puesto-de-bolsa',
    term: 'Puesto de bolsa',
    definition:
      'Intermediario autorizado por la SUGEVAL para comprar y vender valores en la Bolsa Nacional de Valores por cuenta de sus clientes.',
  },
  CAPITAL_SOCIAL: {
    id: 'capital-social',
    term: 'Capital social',
    definition:
      'Aporte de un asociado a su cooperativa. No es un depósito: el FGD no lo cubre y, si la cooperativa quiebra, se paga de último.',
  },
  ROP: {
    id: 'rop',
    term: 'ROP',
    definition:
      'Régimen Obligatorio de Pensiones Complementarias: cuenta individual de cada trabajador asalariado, administrada por una operadora de pensiones.',
  },
  FCL: {
    id: 'fcl',
    term: 'FCL',
    definition:
      'Fondo de Capitalización Laboral: ahorro que aporta el patrono y que el trabajador retira al terminar la relación laboral o después de cinco años con el mismo patrono.',
  },
  FGD: {
    id: 'fgd',
    term: 'Fondo de Garantía de Depósitos (FGD)',
    definition:
      'Fondo creado por la Ley 9816 y administrado por el Banco Central. Cubre, hasta un tope por persona y por entidad, los depósitos en las entidades que aportan a él: bancos, financieras, cooperativas de ahorro y crédito y la Caja de ANDE. Las mutuales y el Banhvi quedan fuera.',
  },
  GARANTIA_DEL_ESTADO: {
    id: 'garantia-del-estado',
    term: 'Garantía del Estado',
    definition:
      'Respaldo legal del Estado a los depósitos en los bancos comerciales del Estado, el BCR y el Banco Nacional, que se suma al FGD.',
  },
  SIPC: {
    id: 'sipc',
    term: 'SIPC',
    definition:
      'Securities Investor Protection Corporation: si un bróker de Estados Unidos quiebra y faltan valores o efectivo de sus clientes, los repone hasta un tope. No cubre pérdidas de mercado.',
  },
  TRANSFERENCIA_INTERNACIONAL: {
    id: 'transferencia-internacional',
    term: 'Transferencia internacional',
    definition:
      'Envío de dinero entre bancos de distintos países, por lo general por la red SWIFT. Pueden cobrar el banco que envía, los bancos intermediarios y el que recibe.',
  },
  RENTA_DE_FUENTE_EXTRANJERA: {
    id: 'renta-de-fuente-extranjera',
    term: 'Renta de fuente extranjera',
    definition:
      'Ingreso generado fuera del territorio del país, como el dividendo de una empresa extranjera o el interés de un bono emitido afuera.',
  },
  RETENCION_SOBRE_DIVIDENDOS: {
    id: 'retencion-sobre-dividendos',
    term: 'Retención sobre dividendos',
    definition:
      'Impuesto que el país de la empresa cobra sobre un dividendo antes de que llegue a un inversionista o a un fondo extranjero.',
  },
  W_8BEN: {
    id: 'w-8ben',
    term: 'Formulario W-8BEN',
    definition:
      'Formulario del IRS con el que una persona que no es estadounidense lo declara ante su bróker o banco de Estados Unidos, que lo usa para saber cuánto retener.',
  },
  IMPUESTO_SUCESORIO: {
    id: 'impuesto-sucesorio',
    term: 'Impuesto sucesorio',
    definition:
      'Impuesto sobre los bienes de una persona fallecida. El de Estados Unidos alcanza a extranjeros no residentes por los bienes situados en ese país, como acciones de empresas estadounidenses.',
  },
  UCITS: {
    id: 'ucits',
    term: 'UCITS',
    definition:
      'Norma de la Unión Europea para fondos que se venden al público. Muchos ETF europeos son UCITS domiciliados en Irlanda.',
  },
  TIPO_DE_CAMBIO: {
    id: 'tipo-de-cambio',
    term: 'Tipo de cambio',
    definition:
      'Precio de una moneda medido en otra. En este curso, cuántos colones cuesta un dólar.',
  },
  MONEX: {
    id: 'monex',
    term: 'Monex',
    definition:
      'Mercado de Monedas Extranjeras del Banco Central, donde se negocian dólares al por mayor. Su promedio ponderado del día es la referencia más citada del tipo de cambio.',
  },
  PSAV: {
    id: 'psav',
    term: 'PSAV',
    definition:
      'Proveedor de servicios de activos virtuales: la figura que la ley costarricense obliga a inscribirse ante la SUGEF.',
  },
  TPM: {
    id: 'tpm',
    term: 'Tasa de Política Monetaria (TPM)',
    definition:
      'Tasa de referencia que fija el Banco Central de Costa Rica para los préstamos a un día entre entidades financieras.',
  },
  BONO: {
    id: 'bono',
    term: 'Bono',
    definition:
      'Título de deuda. Quien lo compra le presta plata al emisor a cambio de intereses y de la devolución del principal en una fecha fijada.',
  },
  LIQUIDEZ: {
    id: 'liquidez',
    term: 'Liquidez',
    definition:
      'Facilidad para convertir un activo en plata rápido y sin perder valor.',
  },
  RIESGO_DE_CONTRAPARTE: {
    id: 'riesgo-de-contraparte',
    term: 'Riesgo de contraparte',
    definition:
      'Posibilidad de que quien le debe la plata (un banco, una cooperativa, un emisor) no pueda pagarla completa o a tiempo.',
  },
  ETF: {
    id: 'etf',
    term: 'ETF',
    definition:
      'Fondo cotizado en bolsa (exchange-traded fund): un fondo de inversión cuyas participaciones se compran y se venden en una bolsa como si fueran acciones.',
  },
  DOMICILIO_DEL_FONDO: {
    id: 'domicilio-del-fondo',
    term: 'Domicilio del fondo',
    definition:
      'País donde está constituido un fondo. Define qué regulación lo cubre y qué impuestos se retienen entre los valores de la cartera y el inversionista.',
  },
  GASTOS_CORRIENTES: {
    id: 'gastos-corrientes',
    term: 'Gastos corrientes (TER)',
    definition:
      'Porcentaje del patrimonio que un fondo cobra cada año por administrarlo. En Estados Unidos se llama expense ratio. Se descuenta del valor del fondo día a día.',
  },
  DIFERENCIAL_DE_COMPRA_Y_VENTA: {
    id: 'diferencial-de-compra-y-venta',
    term: 'Diferencial de compra y venta',
    definition:
      'Distancia entre el mejor precio al que alguien ofrece vender y el mejor al que alguien ofrece comprar. En inglés, bid-ask spread.',
  },
} satisfies Record<string, GlossaryTerm>

/* ── regulator explorer ── */

export const PRODUCTS: ProductProfile[] = [
  {
    id: 'cdp',
    name: 'CDP',
    supervisor: 'SUGEF',
    scope:
      'Supervisa a bancos públicos y privados, financieras, cooperativas de ahorro y crédito y mutuales: según la SUGEF (17 de junio de 2021), las únicas entidades autorizadas para captar ahorro del público, junto con las creadas por ley especial.',
    protection:
      'El FGD cubre hasta ₡6 000 000 de principal por persona y por entidad, sin intereses. En el BCR y el Banco Nacional se suma la garantía del Estado. Las mutuales están fuera del FGD.',
    verify:
      'La lista de entidades supervisadas de la SUGEF, publicada en PDF fechados (la actualización más reciente es del 8 de octubre de 2026), y la lista de entidades que aportan al FGD en el sitio del Banco Central.',
    verifyLabel: 'Lista de entidades de la SUGEF',
    verifyUrl:
      'https://www.sugef.fi.cr/entidades_supervisadas/lista_entidades_supervisadas_por_SUGEF.aspx',
    caution:
      'Estar inscrito ante la SUGEF por el artículo 15 de la Ley 7786 es un registro contra el lavado de dinero: no autoriza a recibir ahorros ni da cobertura del FGD.',
    sources: [
      SOURCES.EF_SUGEF_2021,
      SOURCES.SUGEF_LISTA,
      SOURCES.BCCR_FGD,
      SOURCES.EF_FGD_2024,
    ],
  },
  {
    id: 'fondo',
    name: 'Fondo de inversión',
    supervisor: 'SUGEVAL',
    scope:
      'Lleva el Registro Nacional de Valores e Intermediarios (RNVI), donde deben estar las sociedades administradoras de fondos (SAFI), sus fondos y los fondos extranjeros inscritos para venderse en el país.',
    protection:
      'El FGD no cubre fondos de inversión. La participación sube o baja con la cartera; en un fondo de mercado de dinero, el reembolso tarda dos días como máximo.',
    verify:
      'El RNVI de la SUGEVAL, con listas de SAFI, de fondos locales y de fondos extranjeros inscritos.',
    verifyLabel: 'SAFI inscritas en el RNVI',
    verifyUrl:
      'https://serviciosexternos.sugeval.fi.cr/RNVIWeb/Participantes/SAFI',
    caution:
      'Un fondo inmobiliario es cerrado: para salir hay que vender la participación en bolsa. En octubre de 2026, la del fondo inmobiliario de BCR SAFI se negociaba a menos de la mitad de su valor en libros.',
    sources: [
      SOURCES.SUGEVAL_INICIO,
      SOURCES.OBSERVADOR_FGD_2021,
      SOURCES.SUGEVAL_EN_QUE_INVERTIR,
      SOURCES.NACION_BCR_SAFI_2026,
    ],
  },
  {
    id: 'accion-bnv',
    name: 'Acción o bono en la BNV',
    supervisor: 'SUGEVAL',
    scope:
      'Una entidad que no está en el RNVI no tiene autorización para ofrecer valores ni servicios de intermediación en Costa Rica. Ahí deben estar los puestos de bolsa por los que se compra en la Bolsa Nacional de Valores.',
    protection:
      'Ningún seguro cubre la caída del precio, y el FGD no cubre valores.',
    verify:
      'La lista de puestos de bolsa del RNVI y la de puestos autorizados de la BNV, que tenía 16 en diciembre de 2026.',
    verifyLabel: 'Puestos de bolsa en el RNVI',
    verifyUrl:
      'https://serviciosexternos.sugeval.fi.cr/RNVIWeb/Participantes/PuestosBolsa',
    caution:
      'En setiembre de 2026, 92,8% de lo negociado en la BNV fue deuda pública y las acciones sumaron unos ₡20 millones en todo el mes: vender una acción local puede tomar tiempo.',
    sources: [
      SOURCES.SUGEVAL_ALERTAS,
      SOURCES.OBSERVADOR_FGD_2021,
      SOURCES.BNV_PUESTOS,
      SOURCES.BCCR_IMCE_2026_10,
    ],
  },
  {
    id: 'pension',
    name: 'Pensión complementaria',
    supervisor: 'SUPEN',
    scope:
      'Supervisa a las operadoras de pensiones complementarias y a los regímenes: el básico, el ROP, el voluntario y el FCL.',
    protection:
      'No hay un seguro de depósitos para pensiones. Cada afiliado tiene una cuenta individual cuyo saldo cambia con los rendimientos de la cartera.',
    verify:
      'El sitio de la SUPEN, con estadísticas por operadora, y el estado de cuenta de su operadora.',
    verifyLabel: 'Sitio de la SUPEN',
    verifyUrl: 'https://www.supen.fi.cr/',
    caution:
      'El ROP se paga en mensualidades al pensionarse, no como un monto único.',
    sources: [SOURCES.SUPEN_INICIO, SOURCES.NACION_ROP_2025],
  },
  {
    id: 'seguro',
    name: 'Seguro con ahorro',
    supervisor: 'SUGESE',
    scope:
      'Supervisa a las aseguradoras y a quienes venden seguros: agentes, corredores y sus sociedades.',
    protection:
      'Lo que diga la póliza, respaldado por la solvencia de la aseguradora. El FGD solo cubre depósitos en las entidades de su lista.',
    verify:
      'Las secciones Mercado de Seguros (aseguradoras e intermediarios autorizados) y Pólizas Registradas del sitio de la SUGESE.',
    verifyLabel: 'Sitio de la SUGESE',
    verifyUrl: 'https://www.sugese.fi.cr/',
    caution:
      'A fines de 2026, la SUGESE advertía de correos que usaban su nombre para pedir pagos.',
    sources: [SOURCES.SUGESE_INICIO, SOURCES.BCCR_FGD],
  },
  {
    id: 'broker-extranjero',
    name: 'Bróker extranjero',
    supervisor: 'Reguladores de su país',
    scope:
      'Una plataforma extranjera que no está en el RNVI no tiene autorización de la SUGEVAL para ofrecer valores en el país; la supervisan los reguladores de donde opera. Schwab, por ejemplo, dice estar inscrito ante la SEC y en ninguna otra jurisdicción.',
    protection:
      'La SIPC cubre hasta $500 000 por cliente, de los cuales $250 000 pueden ser efectivo, si un bróker de Estados Unidos quiebra y faltan activos. No exige vivir en Estados Unidos y no cubre pérdidas de mercado.',
    verify:
      'La página legal de la plataforma: qué entidad le abre la cuenta, en qué país está regulada y si es miembro de la SIPC.',
    verifyLabel: 'Qué cubre la SIPC',
    verifyUrl: 'https://www.sipc.org/for-investors/what-sipc-protects',
    caution:
      'Si la cuenta la abre una entidad de otro país, la SIPC no aplica: la entidad de eToro en Seychelles no ofrece ningún fondo de compensación.',
    sources: [
      SOURCES.SUGEVAL_ALERTAS,
      SOURCES.SCHWAB_CUENTA,
      SOURCES.SIPC,
      SOURCES.ETORO_ENTIDADES,
    ],
  },
  {
    id: 'exchange-cripto',
    name: 'Exchange de cripto',
    supervisor: 'SUGEF, solo contra lavado',
    scope:
      'La Ley 10961, vigente desde el 19 de setiembre de 2026, obliga a los proveedores de servicios de activos virtuales a inscribirse ante la SUGEF. La inscripción no equivale a una autorización para operar.',
    protection:
      'Ninguna: no hay seguro de depósitos ni fondo de compensación, y la SIPC no cubre activos digitales que no sean valores.',
    verify:
      'El registro de la SUGEF. Al 6 de diciembre de 2026, su sitio solo mostraba la inscripción por los artículos 15 y 15 bis, sin una lista de proveedores de activos virtuales.',
    verifyLabel: 'Sitio de la SUGEF',
    verifyUrl: 'https://www.sugef.fi.cr/',
    caution:
      'Los bancos y demás entidades reguladas no pueden mantener relaciones comerciales con proveedores no inscritos, y la inscripción no da derecho a abrir cuentas bancarias.',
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

/** FGD cap per person and per entity, in colones, as shown by the BCCR in December 2026. */
export const FGD_CAP = 6_000_000

export const ENTITY_KINDS: ChoiceOption<EntityKind>[] = [
  { value: 'fgd', label: 'Solo con FGD' },
  { value: 'estatal', label: 'BCR o Banco Nacional' },
  { value: 'fuera', label: 'Sin cobertura' },
]

/** Only two state commercial banks carry the State guarantee: BCR and Banco Nacional. */
export const STATE_BANKS = 2

export const GUARANTEE_FIELDS: SliderDefinition<GuaranteeFieldId>[] = [
  {
    id: 'amount',
    label: 'Principal depositado',
    min: 1_000_000,
    max: 60_000_000,
    step: 500_000,
    initial: 20_000_000,
    format: 'colones',
  },
  {
    id: 'entities',
    label: 'Entidades entre las que lo reparte',
    min: 1,
    max: 6,
    step: 1,
    initial: 1,
    format: 'number',
  },
  {
    id: 'recovery',
    label: 'Recuperación supuesta del excedente',
    min: 0,
    max: 1,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

/* ── the real-estate fund case ── */

export const REAL_ESTATE_DATA: ChartDatum[] = [
  { punto: 'Libros, antes', valor: 1008 },
  { punto: 'Libros, después', valor: 1221 },
  { punto: 'Precio de mercado', valor: 600 },
]

export const REAL_ESTATE_SERIES: ChartSeries[] = [
  { key: 'valor', label: 'Dólares por participación', color: 'signal' },
]

/* ── brokers and evidence (pages read on 6 December 2026) ── */

export const EVIDENCE_GROUPS: EvidenceGroup[] = [
  {
    id: 'confirmado',
    label: 'Confirmado',
    description: 'La propia plataforma lo dice en su sitio.',
  },
  {
    id: 'probable',
    label: 'Probable',
    description:
      'Hay una señal en el sitio de la plataforma, pero no una confirmación.',
  },
  {
    id: 'sin-confirmar',
    label: 'Sin confirmar',
    description: 'Ninguna página oficial lo resolvía.',
  },
  {
    id: 'no',
    label: 'No',
    description: 'La plataforma excluye a los residentes de Costa Rica.',
  },
]

export const EVIDENCE_STYLES: Record<EvidenceLevel, string> = {
  confirmado: 'bg-bull/15 text-bull',
  probable: 'bg-signal/15 text-signal',
  'sin-confirmar': 'bg-muted text-muted-foreground',
  no: 'bg-bear/15 text-bear',
}

export const BROKERS: BrokerEntry[] = [
  {
    id: 'ibkr',
    name: 'Interactive Brokers',
    evidence: 'confirmado',
    basis:
      'Costa Rica aparece en la lista de países y territorios disponibles de Interactive Brokers LLC.',
    terms:
      'Mínimo de $0. Acciones y ETF de Estados Unidos en el plan IBKR Pro de precio fijo: $0,005 por acción, con un mínimo de $1 y un máximo de 1% del monto por orden. El plan IBKR Lite es solo para residentes de Estados Unidos. Dos retiros gratis por mes; después, $10 por transferencia en dólares.',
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
      'Su tabla de cargos incluye un método de depósito propio para Costa Rica: SafetyPay con el Banco Nacional.',
    terms:
      'Comisión de $0 y un cargo de compensación por orden de $0,10 en acciones enteras y $0,15 en fraccionadas. Depósito por SafetyPay: 1,55% (mínimo $2,99). Retiro por transferencia internacional: $20, con un retiro mínimo de $25.',
    sources: [SOURCES.HAPI_COMISIONES],
  },
  {
    id: 'schwab',
    name: 'Charles Schwab, cuenta internacional',
    evidence: 'probable',
    basis:
      'Costa Rica está en el selector de país de la solicitud, pero ese selector también muestra Cuba, Irán y Corea del Norte, así que no prueba que la cuenta se apruebe.',
    terms:
      'Depósito mínimo de $0, acciones listadas en línea a $0 y $25 por cada transferencia saliente.',
    sources: [SOURCES.SCHWAB_APERTURA, SOURCES.SCHWAB_CUENTA],
  },
  {
    id: 'etoro',
    name: 'eToro',
    evidence: 'sin-confirmar',
    basis:
      'Su página de entidades no dice qué países atiende cada una, y no se encontró una lista oficial de países.',
    terms: 'Su entidad de Seychelles no ofrece fondo de compensación.',
    sources: [SOURCES.ETORO_ENTIDADES],
  },
  {
    id: 'xtb',
    name: 'XTB',
    evidence: 'no',
    basis:
      'Desde marzo de 2026, su entidad internacional solo abre cuentas a residentes de 16 países, y Costa Rica no está entre ellos. Quienes ya eran clientes conservan el servicio.',
    sources: [SOURCES.XTB_PAISES],
  },
  {
    id: 'firstrade',
    name: 'Firstrade',
    evidence: 'no',
    basis:
      'Su lista de 27 países y regiones aceptados (7 de mayo de 2026) incluye a México, no a Costa Rica.',
    sources: [SOURCES.FIRSTRADE_PAISES],
  },
  {
    id: 'vanguard',
    name: 'Vanguard, Estados Unidos',
    evidence: 'no',
    basis:
      'Pide ser ciudadano o residente permanente de Estados Unidos, con dirección postal allá.',
    sources: [SOURCES.VANGUARD_APERTURA],
  },
  {
    id: 'robinhood',
    name: 'Robinhood',
    evidence: 'no',
    basis:
      'Pide número de Seguro Social de Estados Unidos y una dirección residencial en ese país, Puerto Rico o las Islas Vírgenes de Estados Unidos.',
    sources: [SOURCES.ROBINHOOD_REQUISITOS],
  },
]

/* ── wire costs ── */

/** Banco Nacional, outgoing SWIFT wire, as compiled by Wise on 11 October 2024. */
export const BNCR_WIRE: WireSchedule = {
  percent: 0.0035,
  fixed: 7,
  min: 22,
  max: 85,
}

export const WIRE_FIELDS: SliderDefinition<WireFieldId>[] = [
  {
    id: 'yearly',
    label: 'Monto que envía al año',
    min: 500,
    max: 30_000,
    step: 500,
    initial: 6_000,
    format: 'dollars',
  },
  {
    id: 'transfers',
    label: 'Envíos por año',
    min: 1,
    max: 24,
    step: 1,
    initial: 12,
    format: 'number',
  },
]

export const WIRE_FREQUENCIES = [1, 2, 4, 6, 12, 24]

export const WIRE_SERIES: ChartSeries[] = [
  { key: 'costo', label: 'Comisiones del año', color: 'bear' },
]

/* ── US estate tax for a non-resident non-citizen ── */

export const US_ESTATE_THRESHOLD = 60_000

/** Unified credit: the tentative tax on the first $60,000. */
export const US_ESTATE_CREDIT = 13_000

/** 26 USC 2001(c). */
export const ESTATE_BRACKETS: EstateBracket[] = [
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

export const ESTATE_FIELDS: SliderDefinition<EstateFieldId>[] = [
  {
    id: 'balance',
    label: 'Saldo en el ETF',
    min: 0,
    max: 1_000_000,
    step: 10_000,
    initial: 200_000,
    format: 'dollars',
  },
]

export const ESTATE_DOMICILES: ChoiceOption<FundDomicile>[] = [
  { value: 'eeuu', label: 'Domiciliado en EE. UU.' },
  { value: 'irlanda', label: 'Domiciliado en Irlanda' },
]

export const ESTATE_CHART_MAX = 1_000_000

export const ESTATE_CHART_STEP = 50_000

export const ESTATE_SERIES: ChartSeries[] = [
  { key: 'eeuu', label: 'ETF domiciliado en EE. UU.', color: 'bear' },
  { key: 'irlanda', label: 'ETF domiciliado en Irlanda', color: 'bull' },
]

/* ── taxes side by side (law in force on 6 December 2026) ── */

export const TAX_COLUMNS: CompareColumn[] = [
  { id: 'cr', label: 'Costa Rica' },
  { id: 'eeuu', label: 'Estados Unidos, a un no residente' },
]

export const TAX_ROWS: CompareRow[] = [
  {
    id: 'intereses-locales',
    label: 'Intereses de CDP, bonos y Tesoro Directo',
    cells: {
      cr: '15%, retenido por quien paga como impuesto único. La Ley 9635 fijó una tarifa transitoria menor para los títulos del Banco Popular y de las cooperativas.',
      eeuu: 'No aplica.',
    },
  },
  {
    id: 'ahorro-cooperativa',
    label: 'Ahorro de asociados en cooperativas',
    cells: {
      cr: 'Exento hasta medio salario base al año; 8% sobre el exceso.',
      eeuu: 'No aplica.',
    },
  },
  {
    id: 'cuentas',
    label: 'Cuentas de ahorro y corrientes',
    cells: { cr: 'Intereses exentos.', eeuu: 'No aplica.' },
  },
  {
    id: 'fondo-local',
    label: 'Fondo de inversión local',
    cells: {
      cr: 'El fondo paga el impuesto; el inversionista está exento sobre esa parte.',
      eeuu: 'No aplica.',
    },
  },
  {
    id: 'ganancia-local',
    label: 'Ganancia al vender valores costarricenses',
    cells: {
      cr: '15% sobre la ganancia. Las pérdidas solo se compensan con ganancias de capital.',
      eeuu: 'No aplica.',
    },
  },
  {
    id: 'dividendos-eeuu',
    label: 'Dividendos de acciones o ETF de EE. UU.',
    cells: {
      cr: 'No se gravan: son renta de fuente extranjera (Ley 10381).',
      eeuu: '30% retenido; no hay tratado con Costa Rica.',
    },
  },
  {
    id: 'ucits',
    label: 'Dividendos de EE. UU. dentro de un ETF irlandés',
    cells: {
      cr: 'No se gravan, por la misma razón.',
      eeuu: '15% retenido dentro del fondo; nada al inversionista.',
    },
  },
  {
    id: 'intereses-eeuu',
    label: 'Intereses de depósitos y bonos registrados de EE. UU.',
    cells: {
      cr: 'No se gravan.',
      eeuu: 'Exentos con el formulario W-8BEN.',
    },
  },
  {
    id: 'ganancia-exterior',
    label: 'Ganancia al vender valores en el exterior',
    cells: {
      cr: 'No se grava.',
      eeuu: 'No se grava si pasa menos de 183 días al año en EE. UU.',
    },
  },
  {
    id: 'herencia',
    label: 'Acciones y ETF de EE. UU. al fallecer',
    cells: {
      cr: 'No aplica.',
      eeuu: 'Impuesto sucesorio de 18% a 40%, con un crédito que deja exentos los primeros $60 000.',
    },
  },
  {
    id: 'pension-voluntaria',
    label: 'Pensión voluntaria',
    cells: {
      cr: 'Aportes rebajables hasta 10% del ingreso bruto; rendimientos y beneficios exentos.',
      eeuu: 'No aplica.',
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

export const FX_EXAMPLE_COLONES = 1_000_000

/** MONEX weighted averages on dates the sources confirm. */
export const FX_STARTS: FxStart[] = [
  {
    value: 'jun-2022',
    label: 'Jun 2022',
    rate: 696.76,
    date: 'el 21 de junio de 2022',
  },
  {
    value: 'dic-2022',
    label: 'Dic 2022',
    rate: 597.34,
    date: 'al cierre de 2022',
  },
  {
    value: 'dic-2023',
    label: 'Dic 2023',
    rate: 523.46,
    date: 'al cierre de 2023',
  },
  {
    value: 'ene-2026',
    label: 'Ene 2026',
    rate: 497.07,
    date: 'el 2 de enero de 2026',
  },
]

export const FX_FIELDS: SliderDefinition<FxFieldId>[] = [
  {
    id: 'endRate',
    label: 'Tipo de cambio al vender (₡ por dólar)',
    min: 400,
    max: 720,
    step: 1,
    initial: 442.68,
    format: 'price',
  },
  {
    id: 'dollarReturn',
    label: 'Rendimiento en dólares del período (supuesto)',
    min: -0.3,
    max: 0.6,
    step: 0.01,
    initial: 0.15,
    format: 'signed-percent',
  },
]

export const FX_SERIES: ChartSeries[] = [
  { key: 'tipo', label: 'Colones por dólar', color: 'signal' },
]

/* ── the filterable comparison ── */

export const CRITERIA: CompareColumn[] = [
  { id: 'costos', label: 'Costos' },
  { id: 'impuestos', label: 'Impuestos' },
  { id: 'regulacion', label: 'Regulación y protección' },
  { id: 'acceso', label: 'Acceso y salida' },
  { id: 'minimos', label: 'Mínimos' },
  { id: 'moneda', label: 'Moneda' },
]

export const CRITERION_FILTERS: ChoiceOption<CriterionFilter>[] = [
  { value: 'costos', label: 'Costos' },
  { value: 'impuestos', label: 'Impuestos' },
  { value: 'regulacion', label: 'Regulación' },
  { value: 'acceso', label: 'Acceso' },
  { value: 'minimos', label: 'Mínimos' },
  { value: 'moneda', label: 'Moneda' },
  { value: 'todos', label: 'Todos' },
]

export const ORIGIN_FILTERS: ChoiceOption<OriginFilter>[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'local', label: 'En Costa Rica' },
  { value: 'exterior', label: 'Afuera' },
]

export const INVESTMENT_OPTIONS: InvestmentOption[] = [
  {
    id: 'cdp-colones',
    label: 'CDP en colones',
    origin: 'local',
    cells: {
      costos:
        'Sin comisión aparte: el costo va en la tasa. Promedio bruto a 12 meses: 5,7% en setiembre de 2026.',
      impuestos:
        '15% de los intereses, retenido por la entidad. La Ley 9635 fijó una tarifa transitoria menor para los títulos del Banco Popular y de las cooperativas.',
      regulacion:
        'SUGEF. FGD hasta ₡6 000 000 por persona y por entidad, salvo en las mutuales; garantía del Estado en el BCR y el Banco Nacional.',
      acceso:
        'En línea o en ventanilla. Salir antes depende de la entidad: algunas cobran una penalización y otras no lo permiten.',
      minimos: 'De ₡10 000 (Banco Popular) a ₡250 000 (BAC), agosto de 2026.',
      moneda: 'Colones: sin riesgo cambiario si sus gastos son en colones.',
    },
  },
  {
    id: 'cdp-dolares',
    label: 'CDP en dólares',
    origin: 'local',
    cells: {
      costos:
        'Sin comisión aparte. Promedio bruto a 12 meses en setiembre de 2026: 4,7%; 4,1% en bancos estatales y 5,0% en privados.',
      impuestos: '15% de los intereses, retenido por la entidad.',
      regulacion:
        'SUGEF. FGD hasta ₡6 000 000 por persona y por entidad, salvo en las mutuales; garantía del Estado en el BCR y el Banco Nacional.',
      acceso:
        'En línea o en ventanilla. Salir antes depende de la entidad: algunas cobran una penalización y otras no lo permiten.',
      minimos:
        'Desde $100 en el Banco Nacional, el BCR y varias cooperativas (agosto de 2026). En BAC, $2 500 según esa encuesta y $1 500 según la página del banco.',
      moneda:
        'Dólares: si gasta en colones, el tipo de cambio entra en el resultado.',
    },
  },
  {
    id: 'fondo-mercado-de-dinero',
    label: 'Fondo de mercado de dinero',
    origin: 'local',
    cells: {
      costos:
        'Comisión de administración de 0,75% anual en el fondo en dólares de Popular SAFI y en el promedio de la industria (31 de diciembre de 2025).',
      impuestos:
        'El fondo paga el impuesto; el inversionista está exento sobre esa parte.',
      regulacion: 'SUGEVAL. El FGD no cubre fondos.',
      acceso: 'Reembolso en dos días como máximo.',
      minimos:
        'Unos ₡5 000 o $10 según la BNV; desde $1 o ₡1 en la app avit (julio de 2026).',
      moneda: 'Hay fondos en colones y en dólares.',
    },
  },
  {
    id: 'fondo-inmobiliario',
    label: 'Fondo inmobiliario',
    origin: 'local',
    cells: {
      costos:
        'El costo de salir es el descuento: en octubre de 2026, una participación de BCR SAFI valía $1 221 en libros y se negociaba a $600.',
      impuestos:
        'El fondo paga el impuesto; el inversionista está exento sobre esa parte.',
      regulacion: 'SUGEVAL. Sin FGD.',
      acceso:
        'Fondo cerrado: para salir hay que vender en la BNV por medio de un puesto de bolsa, al precio de mercado.',
      minimos:
        '$1 000 si tiene inmuebles en Costa Rica y $5 000 si los tiene afuera (octubre de 2025).',
      moneda: 'Dólares en los casos citados.',
    },
  },
  {
    id: 'tesoro-directo',
    label: 'Tesoro Directo',
    origin: 'local',
    cells: {
      costos:
        'Sin comisión. Tasas brutas promedio de uno a tres años en agosto de 2026: 5,63% en colones y 5,21% en dólares.',
      impuestos: '15% retenido.',
      regulacion:
        'Deuda del Gobierno, colocada por Hacienda en Central Directo del Banco Central.',
      acceso:
        'Pide firma digital y una cuenta en Central Directo. No se vende en bolsa y redimir antes depende del emisor.',
      minimos: '₡250 000 o $1 000.',
      moneda: 'Colones o dólares.',
    },
  },
  {
    id: 'puesto-de-bolsa',
    label: 'Cuenta en un puesto de bolsa',
    origin: 'local',
    cells: {
      costos:
        'Una comisión por cada compra o venta, según la tarifa del puesto.',
      impuestos:
        '15% sobre intereses, dividendos y ganancias de fuente costarricense.',
      regulacion:
        'SUGEVAL; 16 puestos en la lista de la BNV en diciembre de 2026. Sin FGD.',
      acceso:
        'Sobre todo bonos del Gobierno y de bancos; algunos puestos ofrecen mercados internacionales.',
      minimos: 'Alrededor de $150 000, según la BNV.',
      moneda:
        'Colones y dólares; en setiembre de 2026, 29,3% de lo negociado en la BNV fue en dólares.',
    },
  },
  {
    id: 'app-de-puesto',
    label: 'App de un puesto (avit, Órbita)',
    origin: 'local',
    cells: {
      costos:
        'avit: comisiones del prospecto de cada fondo y 1% anual sobre carteras administradas. Órbita: sin comisión por inversión, con una suscripción mensual prevista y sin monto publicado (julio de 2026).',
      impuestos:
        'Depende del producto. Al 6 de diciembre de 2026 no se pudo confirmar cómo se gravan los ETF extranjeros comprados por medio de un puesto local.',
      regulacion: 'SUGEVAL: las dos apps pertenecen a puestos de bolsa.',
      acceso:
        'Apertura en línea. Fondos de mercado de dinero, carteras de ETF y bonos del Tesoro de EE. UU. (avit) o una cartera automática con un ETF del S&P 500 (Órbita).',
      minimos:
        'Desde $1 en fondos y $200 en carteras de ETF (avit); desde $10 (Órbita).',
      moneda:
        'Colones o dólares; avit permite cambiar de moneda dentro de la app.',
    },
  },
  {
    id: 'pension-voluntaria',
    label: 'Pensión voluntaria',
    origin: 'local',
    cells: {
      costos:
        'Comisión anual sobre el saldo de 1,50% en colones y de 0,80% a 1,00% en dólares (enero de 2026).',
      impuestos:
        'Aportes rebajables hasta 10% del ingreso bruto; rendimientos y beneficios exentos.',
      regulacion: 'SUPEN.',
      acceso:
        'Retiro sin devolver beneficios desde los 57 años con 66 meses en el plan.',
      minimos: 'Aportes desde ₡5 000 al mes.',
      moneda: 'Colones, dólares o ambos.',
    },
  },
  {
    id: 'etf-eeuu',
    label: 'ETF de EE. UU. en un bróker de EE. UU.',
    origin: 'exterior',
    cells: {
      costos:
        'Por orden: $0 en Schwab, $0,10 o $0,15 de compensación en Hapi y $0,005 por acción, con un mínimo de $1, en Interactive Brokers. Se suman el gasto del fondo y las transferencias: de $22 a $85 por envío desde el Banco Nacional (tarifa de 2024) y hasta $25 por retiro.',
      impuestos:
        'EE. UU. retiene 30% de los dividendos. Al 6 de diciembre de 2026, Costa Rica no gravaba esa renta y el expediente 25.796 seguía en comisión. Impuesto sucesorio de EE. UU. sobre lo que pase de $60 000.',
      regulacion:
        'Reguladores de EE. UU. La SIPC cubre hasta $500 000 si el bróker quiebra; no cubre pérdidas de mercado.',
      acceso:
        'Confirmado en Interactive Brokers y Hapi; probable en Schwab; no en Vanguard, Robinhood, Firstrade ni XTB (6 de diciembre de 2026).',
      minimos:
        '$0 en Interactive Brokers y Schwab; depósitos desde $5 por SafetyPay en Hapi.',
      moneda:
        'Dólares: si sus gastos son en colones, carga el riesgo cambiario.',
    },
  },
  {
    id: 'etf-irlanda',
    label: 'ETF irlandés (UCITS)',
    origin: 'exterior',
    cells: {
      costos:
        'En las filas revisadas de la tarifa europea de Interactive Brokers (Austria, Bélgica y las bolsas bálticas), el plan escalonado cobra 0,05% por orden, con un mínimo de €1,25. Se suman el gasto del fondo y las mismas transferencias que con un ETF de EE. UU.',
      impuestos:
        '15% retenido dentro del fondo sobre dividendos de EE. UU.; nada al inversionista. Por lo general, no cuenta para el impuesto sucesorio de EE. UU.',
      regulacion:
        'Fondo regulado en la Unión Europea; la protección de la cuenta depende del bróker.',
      acceso:
        'Requiere un bróker con acceso a bolsas europeas. Interactive Brokers restringe los fondos sin documento KID solo a clientes minoristas de Europa y el Reino Unido.',
      minimos: '$0 en Interactive Brokers.',
      moneda:
        'Según la bolsa, se compra en dólares, euros o libras. Cambiar de moneda en Interactive Brokers cuesta al menos $2 por orden.',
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

/** Withholding on Costa Rican interest (Ley 9635). */
export const LOCAL_WITHHOLDING = 0.15

/** Bringing the money back: a $25 broker wire (Schwab) plus $17 to receive it at Banco Nacional. */
export const NET_RETURN_WIRE_IN = 42

export const NET_RETURN_FIELDS: SliderDefinition<NetReturnFieldId>[] = [
  {
    id: 'amount',
    label: 'Monto en dólares',
    min: 1_000,
    max: 100_000,
    step: 1_000,
    initial: 10_000,
    format: 'dollars',
  },
  {
    id: 'years',
    label: 'Plazo',
    min: 1,
    max: 30,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'cdpRate',
    label: 'Tasa bruta del CDP (supuesto)',
    min: 0,
    max: 0.08,
    step: 0.001,
    initial: 0.047,
    format: 'percent',
  },
  {
    id: 'fundReturn',
    label: 'Rendimiento total del fondo (supuesto)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
  {
    id: 'dividendYield',
    label: 'Parte que se paga en dividendos (supuesto)',
    min: 0,
    max: 0.04,
    step: 0.001,
    initial: 0.015,
    format: 'percent',
  },
  {
    id: 'fundFee',
    label: 'Gasto anual del fondo (supuesto)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
]

export const NET_DOMICILES: DomicileOption[] = [
  { value: 'eeuu', label: 'ETF de EE. UU. (30%)', withholding: 0.3 },
  { value: 'irlanda', label: 'ETF irlandés (15%)', withholding: 0.15 },
]

export const NET_RETURN_SERIES: ChartSeries[] = [
  { key: 'cdp', label: 'CDP en dólares, después del 15%', color: 'signal' },
  {
    key: 'fondo',
    label: 'Fondo afuera, después de retención, gasto y transferencias',
    color: 'alt',
  },
  {
    key: 'bruto',
    label: 'Fondo sin costos ni impuestos',
    color: 'muted',
    dashed: true,
  },
]

/* ── decision aid ── */

export const DECISION_QUESTIONS: DecisionQuestion[] = [
  {
    id: 'monto',
    prompt: '¿Cuánto va a invertir?',
    options: [
      {
        value: 'menos-1000',
        label: 'Menos de $1 000',
        local:
          'Hay fondos desde unos ₡5 000 o $10 y apps desde $1; un CDP en dólares se abre desde $100 en varias entidades.',
        foreign:
          'Cada envío desde el Banco Nacional cuesta al menos $22 (tarifa de 2024): 2,2% de $1 000 y más en montos menores.',
        sources: [
          SOURCES.BNV_FAQ,
          SOURCES.EF_APPS_2026_07,
          SOURCES.EF_CDP_DOLARES_2026_08,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'hasta-10000',
        label: 'De $1 000 a $10 000',
        local:
          'Alcanza para Tesoro Directo, que pide un mínimo de ₡250 000 o $1 000. Una cuenta propia en un puesto de bolsa apunta a montos de unos $150 000.',
        foreign:
          'El cargo fijo pesa menos: con la tarifa de 2024 del Banco Nacional, enviar $10 000 cuesta $42, 0,42%.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.BNV_FAQ,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'mas-de-10000',
        label: 'Más de $10 000',
        local:
          'El FGD cubre ₡6 000 000 por persona y por entidad; lo que pase de ahí depende de la entidad, salvo en el BCR y el Banco Nacional.',
        foreign:
          'Por encima de $60 000 en acciones o ETF de EE. UU., sus herederos enfrentarían el impuesto sucesorio de ese país; un ETF irlandés, por lo general, queda fuera.',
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
    prompt: '¿Cuándo va a necesitar la plata?',
    options: [
      {
        value: 'menos-de-uno',
        label: 'En menos de un año',
        local:
          'Un fondo de mercado de dinero devuelve en dos días como máximo; un CDP puede no permitir salir antes del plazo.',
        foreign:
          'Traer la plata de vuelta puede costar un cargo de retiro en el bróker y otro de recepción en el banco, y una transferencia del Banco Nacional tardaba de tres a cinco días hábiles en 2024.',
        sources: [
          SOURCES.SUGEVAL_EN_QUE_INVERTIR,
          SOURCES.NACION_CDP_COLONES_2026_05,
          SOURCES.IBKR_OTROS_CARGOS,
          SOURCES.WISE_BNCR,
        ],
      },
      {
        value: 'uno-a-cinco',
        label: 'De uno a cinco años',
        local:
          'Un CDP o un título de Tesoro Directo se compra a un plazo que puede escoger. Tesoro Directo no se negocia en bolsa, y solo el emisor decide si acepta redimirlo antes del vencimiento.',
        foreign:
          'Un fondo de acciones puede valer menos que lo invertido al final de un plazo corto, y el tipo de cambio también se mueve.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.CENTRAL_DIRECTO_GUIA,
          SOURCES.OBSERVADOR_DOLAR_2026_12,
        ],
      },
      {
        value: 'mas-de-cinco',
        label: 'En más de cinco años',
        local:
          'Los aportes a la pensión voluntaria tienen beneficios fiscales, que se conservan si el retiro es a los 57 años con al menos 66 meses en el plan; un retiro anticipado obliga a devolverlos.',
        foreign:
          'Los costos anuales se acumulan: la retención de 30% o 15% sobre cada dividendo y el gasto del fondo se cobran todos los años.',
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
    prompt: '¿En qué moneda son sus metas?',
    options: [
      {
        value: 'colones',
        label: 'En colones',
        local:
          'Un CDP o un fondo en colones no tiene riesgo cambiario. En setiembre de 2026, los CDP en colones a 12 meses se pactaron en promedio a 5,7% bruto.',
        foreign:
          'Lo invertido afuera queda en dólares o euros: del 21 de junio de 2022 al 2 de diciembre de 2026, el dólar perdió 36,4% frente al colón.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.OBSERVADOR_DOLAR_2026_12],
      },
      {
        value: 'dolares',
        label: 'En dólares',
        local:
          'Hay CDP, fondos y Tesoro Directo en dólares, con tasas menores que en colones: 4,7% contra 5,7% brutos a 12 meses en setiembre de 2026.',
        foreign:
          'Si sus gastos son en dólares, el tipo de cambio pesa menos; quedan los costos de transferencia.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.WISE_BNCR],
      },
      {
        value: 'ambas',
        label: 'En las dos',
        local:
          'Puede tener una parte en colones y otra en dólares sin salir del país.',
        foreign:
          'Lo que invierta afuera queda en dólares, y la parte de sus metas que es en colones queda expuesta al tipo de cambio.',
        sources: [SOURCES.BCCR_IMCE_2026_10, SOURCES.OBSERVADOR_DOLAR_2026_12],
      },
    ],
  },
  {
    id: 'tramites',
    prompt: '¿Cuánto papeleo está dispuesto a llevar?',
    options: [
      {
        value: 'poco',
        label: 'Lo mínimo',
        local:
          'Un CDP se abre en la banca en línea, y la entidad retiene el impuesto como impuesto único y definitivo, así que usted no tiene que declarar esos intereses.',
        foreign:
          'Abrir una cuenta afuera pide documentos como pasaporte, comprobante de domicilio y el formulario W-8BEN, y en BAC hay que activar las transferencias internacionales antes de enviar.',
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
        label: 'Algo de papeleo',
        local:
          'Tesoro Directo pide firma digital, el formulario «Conozca a su cliente» del Banco Central y una cuenta bancaria.',
        foreign:
          'Quien retiene en EE. UU. reporta el pago y lo retenido en el formulario 1042-S, y BAC pide probar el origen de los fondos si una transferencia entrante de una persona pasa de $25 000.',
        sources: [
          SOURCES.HACIENDA_TESORO_DIRECTO,
          SOURCES.IRS_PUB_515,
          SOURCES.BAC_RECIBIR,
        ],
      },
      {
        value: 'mucho',
        label: 'No me molesta',
        local:
          'Una cuenta propia en un puesto de bolsa da acceso a bonos del Gobierno y de bancos en la BNV; cada compra o venta paga una comisión.',
        foreign:
          'Si fallece con más de $60 000 en bienes situados en EE. UU., sus herederos deben presentar el formulario 706-NA ante el IRS.',
        sources: [
          SOURCES.BNV_FAQ,
          SOURCES.EF_PUESTOS_2025,
          SOURCES.IRS_SUCESIONES,
        ],
      },
    ],
  },
]

export const DECISION_INITIAL: DecisionAnswers = {
  monto: 'hasta-10000',
  plazo: 'mas-de-cinco',
  moneda: 'colones',
  tramites: 'poco',
}

export const KEY_POINTS: string[] = [
  'Cada producto tiene su supervisor: la SUGEF para depósitos, la SUGEVAL para valores y fondos, la SUPEN para pensiones y la SUGESE para seguros. Una empresa inscrita ante la SUGEF solo por la ley contra el lavado de dinero no tiene supervisión de su solvencia ni permiso para captar ahorro.',
  'El FGD cubre hasta ₡6 000 000 de principal por persona y por entidad. En 2024, quienes tenían más que eso en Coopeservidores y Desyfin recuperaron solo una parte del excedente, y aun los montos cubiertos tardaron meses en pagarse.',
  'Afuera, los costos fijos pesan: con la tarifa del Banco Nacional revisada en 2024, cada transferencia cuesta al menos $22, así que enviar montos pequeños cada mes encarece la inversión.',
  'Al 6 de diciembre de 2026, Costa Rica retiene 15% sobre intereses locales y no grava la renta de fuente extranjera de una persona; EE. UU. retiene 30% de los dividendos y cobra impuesto sucesorio sobre sus acciones por encima de $60 000. El expediente 25.796, que gravaría la renta extranjera, seguía en comisión.',
  'Invertir en dólares con un ingreso en colones suma el tipo de cambio al resultado: del 21 de junio de 2022 al 2 de diciembre de 2026, el dólar perdió 36,4% frente al colón.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'registro',
    prompt:
      'Una empresa dice estar «inscrita ante la SUGEF» por el artículo 15 de la Ley 7786 y ofrece una tasa alta por sus ahorros. ¿Qué significa esa inscripción?',
    options: [
      {
        id: 'a',
        text: 'Que la SUGEF supervisa su solvencia y el FGD cubre los depósitos.',
      },
      {
        id: 'b',
        text: 'Que está registrada solo para prevenir el lavado de dinero, sin supervisión de su solvencia ni permiso para captar ahorro.',
      },
      { id: 'c', text: 'Que la SUGEVAL aprobó sus productos de inversión.' },
      { id: 'd', text: 'Que el Banco Central garantiza la tasa ofrecida.' },
    ],
    answer: 'b',
    explanation:
      'La inscripción por los artículos 15 y 15 bis es un control contra el lavado de dinero. Según la SUGEF, solo pueden captar ahorro del público los bancos, las cooperativas de ahorro y crédito, las financieras no bancarias, las mutuales y las entidades creadas por ley especial, y esas aparecen en su lista de entidades supervisadas. La SUGEVAL, por su parte, publica alertas sobre entidades que ofrecen inversiones sin estar inscritas.',
  },
  {
    id: 'garantia',
    prompt:
      'Una persona tiene ₡10 000 000 en un CDP de una cooperativa supervisada y otros ₡10 000 000 en el BCR. Si las dos entidades quebraran, ¿qué la protege?',
    options: [
      {
        id: 'a',
        text: 'Un solo tope de ₡6 000 000, porque el FGD cubre por persona.',
      },
      {
        id: 'b',
        text: 'En la cooperativa, ₡6 000 000 del FGD; en el BCR, el FGD más la garantía del Estado sobre el resto.',
      },
      {
        id: 'c',
        text: 'Los ₡20 000 000 completos, porque las dos están supervisadas por la SUGEF.',
      },
      { id: 'd', text: 'Nada, porque el FGD solo cubre cuentas de ahorro.' },
    ],
    answer: 'b',
    explanation:
      'El tope del FGD es de ₡6 000 000 de principal por persona y por entidad, en depósitos a la vista y a plazo. El BCR y el Banco Nacional tienen además la garantía del Estado. En la cooperativa, los otros ₡4 000 000 dependerían de lo que se recupere de sus activos: en Coopeservidores, quienes pasaban el tope recuperaron 63,44% del excedente, y el pago de los montos cubiertos empezó tres meses y medio después de la intervención.',
  },
  {
    id: 'transferencias',
    prompt:
      'Usted quiere enviar $6 000 al año a un bróker de EE. UU. Con la tarifa del Banco Nacional revisada en 2024 (0,35% más $7, con un mínimo de $22), ¿cuánto cobra el banco si lo hace en 12 envíos mensuales y si lo hace en uno solo?',
    options: [
      {
        id: 'a',
        text: 'Lo mismo, porque la comisión es un porcentaje del monto.',
      },
      { id: 'b', text: '$264 en 12 envíos y $28 en uno.' },
      { id: 'c', text: '$84 en 12 envíos y $28 en uno.' },
      { id: 'd', text: '$22 en 12 envíos y $85 en uno.' },
    ],
    answer: 'b',
    explanation:
      'Cada envío de $500 da 0,35% × 500 + 7 = $8,75, por debajo del mínimo, así que paga $22: 12 × 22 = $264, 4,4% de lo enviado. Un envío de $6 000 cuesta 0,35% × 6 000 + 7 = $28, 0,47%. A eso se suman los cargos de bancos intermediarios y, si la plata empieza en colones, el diferencial cambiario.',
  },
  {
    id: 'dividendos',
    prompt:
      'Una persona residente en Costa Rica recibe un dividendo de $100 de un ETF domiciliado en EE. UU. Con las reglas vigentes al 6 de diciembre de 2026, ¿cuánto le queda?',
    options: [
      {
        id: 'a',
        text: '$70: EE. UU. retiene 30% y Costa Rica no grava esa renta de fuente extranjera.',
      },
      {
        id: 'b',
        text: '$85: EE. UU. retiene 15% por un tratado con Costa Rica.',
      },
      { id: 'c', text: '$59,50: 30% en EE. UU. y otro 15% en Costa Rica.' },
      { id: 'd', text: '$100: los dividendos de fondos no pagan impuestos.' },
    ],
    answer: 'a',
    explanation:
      'Costa Rica no tiene tratado de renta con EE. UU., así que la retención es la tarifa completa de 30%. Con la Ley 10381, Costa Rica no grava hoy la renta de fuente extranjera de una persona. Los $59,50 son lo que pasaría si se aprobara el expediente 25.796 como fue presentado: 15% sobre los $70 que quedan. Al 6 de diciembre de 2026 seguía en comisión, sin dictamen. A un ETF irlandés le retienen 15% dentro del fondo, en lugar de 30%. Confirme su caso con un profesional tributario.',
  },
  {
    id: 'tipo-de-cambio',
    prompt:
      'Alguien cambió ₡1 000 000 a dólares el 2 de enero de 2026, a ₡497,07, y su inversión ganó 4% en dólares. Si vuelve a colones a ₡442,68, el promedio de Monex del 4 de diciembre de 2026, ¿qué resultado tiene en colones?',
    options: [
      { id: 'a', text: 'Gana 4%, igual que en dólares.' },
      { id: 'b', text: 'Pierde cerca de 7,4%.' },
      { id: 'c', text: 'Pierde cerca de 10,9%.' },
      { id: 'd', text: 'Gana cerca de 15%.' },
    ],
    answer: 'b',
    explanation:
      'El dólar bajó de ₡497,07 a ₡442,68, un 10,9%. Los $2 011,79 que compró crecieron a $2 092,26, que a ₡442,68 son unos ₡926 200: 7,4% menos que el millón inicial, antes del diferencial cambiario del banco. Para no perder en colones, la inversión tenía que ganar 12,3% en dólares.',
  },
]
