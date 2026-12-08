import { RegulatorExplorer } from '@/app/(es)/costa-rica/components/regulator-explorer'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SupervisionSection = () => (
  <LessonSection id='supervision' title='Quién vigila cada producto'>
    <Prose>
      <p>
        En Costa Rica, el supervisor depende del producto. Un mismo grupo
        financiero puede venderle un CDP, las participaciones de un fondo de
        inversión y un seguro, y cada uno responde ante una{' '}
        <Term term={TERMS.SUPERINTENDENCIA}>superintendencia</Term> distinta: el
        CDP ante la SUGEF, el fondo ante la SUGEVAL y el seguro ante la SUGESE.
        Las pensiones complementarias le tocan a la SUPEN. Por encima de las
        cuatro está el <Term term={TERMS.CONASSIF}>CONASSIF</Term>, el consejo
        que el 13 de mayo de 2024 ordenó intervenir la cooperativa
        Coopeservidores.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
      </p>
      <p>
        Recibir ahorros del público requiere autorización. Según un comunicado
        de la SUGEF del 17 de junio de 2021, solo pueden hacerlo los bancos
        públicos y privados, las cooperativas de ahorro y crédito, las
        financieras no bancarias, las mutuales y las entidades creadas por una
        ley especial.
        <Cite source={SOURCES.EF_SUGEF_2021} /> La SUGEF publica la lista de
        entidades que supervisa en documentos fechados; la actualización más
        reciente es del 8 de octubre de 2026.
        <Cite source={SOURCES.SUGEF_LISTA} />
      </p>
      <p>
        Otras empresas se presentan como «inscritas ante la SUGEF». Esa
        inscripción, por los artículos 15 y 15 bis de la Ley 7786, es un control
        contra el lavado de dinero: la SUGEF no revisa la solvencia de esas
        empresas, no las autoriza a captar ahorro y no les permite anunciarse
        como supervisadas.
        <Cite source={SOURCES.EF_SUGEF_2021} /> La Ley 10961, vigente desde el
        19 de setiembre de 2026, aplica la misma lógica a los{' '}
        <Term term={TERMS.PSAV}>
          proveedores de servicios de activos virtuales
        </Term>
        : deben inscribirse ante la SUGEF, y la inscripción no es una
        autorización para operar.
        <Cite source={SOURCES.CONSORTIUM_10961} />
        <Cite source={SOURCES.LEXLATIN_10961} /> Al 6 de diciembre de 2026, el
        sitio de la SUGEF todavía no mostraba una lista de esos proveedores.
        <Cite source={SOURCES.SUGEF_INICIO} />
      </p>
      <p>
        Para valores y fondos, la referencia es el Registro Nacional de Valores
        e Intermediarios (RNVI) de la SUGEVAL. Una plataforma que no está ahí no
        tiene autorización para ofrecer valores en el país, y la SUGEVAL publica
        alertas sobre las que lo hacen de todos modos, desde operadores de forex
        hasta sitios que se presentan como educación financiera.
        <Cite source={SOURCES.SUGEVAL_INICIO} />
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> Una cuenta en un bróker de
        otro país la supervisa el regulador del país donde está la entidad que
        la abre. Schwab, por ejemplo, dice estar inscrito ante la SEC de Estados
        Unidos y en ninguna otra jurisdicción.
        <Cite source={SOURCES.SCHWAB_CUENTA} />
      </p>
      <p>
        El Banco Central no es una superintendencia, pero administra el{' '}
        <Term term={TERMS.FGD}>Fondo de Garantía de Depósitos</Term>, opera
        SINPE, Monex y Central Directo, y fija la política monetaria.
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.BCCR_TPM_2026_11} />
      </p>
    </Prose>
    <RegulatorExplorer />
  </LessonSection>
)
