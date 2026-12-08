import { GuaranteeChecker } from '@/app/(es)/costa-rica/components/guarantee-checker'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ProtectionSection = () => (
  <LessonSection id='proteccion' title='Qué lo protege si la entidad quiebra'>
    <Prose>
      <p>
        Un depósito es un préstamo que usted le hace a la entidad, y tiene{' '}
        <Term term={TERMS.RIESGO_DE_CONTRAPARTE}>riesgo de contraparte</Term>:
        si la entidad quiebra, su plata depende de lo que alguien le devuelva.
        En Costa Rica, la protección básica es el FGD. Al 6 de diciembre de
        2026, su tope era de ₡6 000 000 por persona y por entidad, en cualquier
        moneda, en cuentas y en depósitos a plazo. El fondo paga el principal
        sin los intereses, y antes de pagar rebaja lo que usted le deba a la
        entidad.
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.EF_FGD_2024} /> La cobertura empezó en mayo de
        2021 y no incluye valores ni fondos de inversión.
        <Cite source={SOURCES.OBSERVADOR_FGD_2021} /> Tampoco incluye el{' '}
        <Term term={TERMS.CAPITAL_SOCIAL}>capital social</Term> de una
        cooperativa, que en una liquidación se paga de último.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
      </p>
      <p>
        En diciembre de 2026 aportaban al fondo 37 entidades: el BCR, el Banco
        Nacional y el Banco Popular, 11 bancos privados, cuatro financieras, 18
        cooperativas de ahorro y crédito y la Caja de ANDE. Las mutuales y el
        Banhvi están fuera del FGD.
        <Cite source={SOURCES.BCCR_FGD} /> En el BCR y el Banco Nacional se suma
        la <Term term={TERMS.GARANTIA_DEL_ESTADO}>garantía del Estado</Term>,
        que según la Procuraduría no tiene más límite que la solvencia del
        propio Estado. No alcanza a los bancos privados, a las cooperativas ni a
        las asociaciones solidaristas.
        <Cite source={SOURCES.EF_FGD_2024} /> El fondo es pequeño para lo que
        cubre: al cierre de 2025 tenía ₡20 482 millones, menos de 1% de los
        depósitos garantizados, y al ritmo de entonces tardaría unos 50 años en
        llegar a la meta legal de 5%.
        <Cite source={SOURCES.EF_FGD_2026} />
      </p>
      <p>
        En 2024, el CONASSIF intervino dos entidades supervisadas. En
        Coopeservidores, intervenida el 13 de mayo, 97% de los clientes tenía
        menos de ₡6 000 000 y recuperó todo, pero los reembolsos empezaron el 28
        de agosto, tres meses y medio después. Quienes pasaban el tope
        recuperaron 63,44% del excedente, y quedaron sin recuperar ₡158 130
        millones de 5 558 ahorrantes.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
        <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES_2025} /> En la
        financiera Desyfin, intervenida el 13 de agosto, los depositantes
        cubiertos cobraron el 18 de agosto de 2025, un año después y solo en
        colones; quienes pasaban el tope recibieron 48,97% del excedente en el
        primer pago.
        <Cite source={SOURCES.EF_DESYFIN_2025} /> En ninguno de los dos casos se
        usó el FGD: los montos cubiertos se pagaron con los activos de cada
        entidad.
        <Cite source={SOURCES.SEMANARIO_FGD_2024} />
      </p>
      <p>Mueva el monto, las entidades y el tipo de entidad.</p>
    </Prose>
    <GuaranteeChecker />
    <Prose>
      <p>
        Afuera, la protección depende de la entidad que le abre la cuenta. Si es
        un bróker de Estados Unidos miembro de la{' '}
        <Term term={TERMS.SIPC}>SIPC</Term> y quiebra con faltantes, la SIPC
        repone hasta $500 000 por cliente, de los cuales $250 000 pueden ser
        efectivo, y no exige que el cliente viva en Estados Unidos. No cubre
        caídas de precio, malos consejos, futuros, divisas ni activos digitales
        que no sean valores.
        <Cite source={SOURCES.SIPC} /> Si la cuenta la abre una entidad de otro
        país, rigen las reglas de ese país: la entidad de eToro en Seychelles,
        por ejemplo, no ofrece ningún fondo de compensación.
        <Cite source={SOURCES.ETORO_ENTIDADES} />
      </p>
    </Prose>
    <Callout tone='cuidado' title='Más de ₡6 000 000 en una sola entidad'>
      <p>
        El tope es por persona y por entidad: dos CDP en la misma cooperativa
        comparten un solo tope de ₡6 000 000, aunque uno sea en colones y otro
        en dólares.
        <Cite source={SOURCES.BCCR_FGD} /> Fuera del BCR y el Banco Nacional, lo
        que pase de ese monto depende de lo que se recupere de los activos de la
        entidad, y en 2024 aun la parte cubierta tardó entre tres meses y medio
        y un año en pagarse.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
        <Cite source={SOURCES.EF_DESYFIN_2025} />
      </p>
    </Callout>
  </LessonSection>
)
