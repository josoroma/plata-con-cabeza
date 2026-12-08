import { RiskKindsTable } from '@/app/(es)/fundamentos/components/risk-kinds-table'
import { RiskReturnTable } from '@/app/(es)/fundamentos/components/risk-return-table'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { riskFacts } from '@/app/(es)/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RiskSection = () => {
  const facts = riskFacts()

  return (
    <LessonSection id='riesgo' title='El rendimiento se paga con riesgo'>
      <Prose>
        <p>
          De {facts.period}, las letras del Tesoro de Estados Unidos, préstamos
          a tres meses al gobierno de ese país, rindieron {facts.billsNominal}{' '}
          al año en dólares y no cerraron ningún año en negativo. El S&amp;P
          500, con dividendos reinvertidos, rindió {facts.stocksNominal} al año,
          pero cerró en negativo {facts.stocksLosing} de esos {facts.years} años
          y en {facts.stocksWorstYear} perdió {facts.stocksWorst}.
          <Cite source={SOURCES.DAMODARAN} />
          <Cite source={SOURCES.SP500_TR} /> La diferencia de rendimiento fue el
          pago por aguantar la <Term term={TERMS.VOLATILIDAD}>volatilidad</Term>
          , cuánto suben y bajan los rendimientos de un año a otro.
        </p>
        <p>
          Más riesgo no garantiza más rendimiento. Las acciones de mercados
          emergentes tuvieron una volatilidad de {facts.emergingVolatility},
          contra {facts.stocksVolatility} del S&amp;P 500, y en el mismo periodo
          rindieron menos: {facts.emergingNominal} al año.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </p>
      </Prose>
      <RiskReturnTable />
      <Prose>
        <p>
          La volatilidad es una sola de las formas de riesgo. Para quien ahorra
          en Costa Rica hay otras cinco que pueden pesar igual o más.
        </p>
      </Prose>
      <RiskKindsTable />
      <Prose>
        <p>
          Con un CDP o una cuenta de ahorro, el riesgo que más pesa es el{' '}
          <Term term={TERMS.RIESGO_DE_CONTRAPARTE}>riesgo de contraparte</Term>:
          que la entidad no pueda devolver la plata. El FGD cubre hasta{' '}
          {facts.fgdLimit} por persona y por entidad, sin importar la moneda, y
          solo el monto depositado, no los intereses. Al {facts.fgdEntitiesAsOf}
          , la lista del Banco Central tenía {facts.fgdEntities} entidades que
          aportan al fondo, entre bancos, financieras y cooperativas de ahorro y
          crédito; las mutuales no están en ella.
          <Cite source={SOURCES.BCCR_FGD} /> La cobertura empezó en{' '}
          {facts.fgdSince} y no incluye los valores ni los fondos de inversión.
          <Cite source={SOURCES.OBSERVADOR_FGD_2021} /> Los bancos comerciales
          del Estado, el BCR y el Banco Nacional, tienen además una garantía del
          Estado.
          <Cite source={SOURCES.FINANCIERO_FGD} />
        </p>
      </Prose>
      <Callout tone='dato' title='Lo que pasó en 2024'>
        <p>
          Coopeservidores fue intervenida el {facts.coopIntervened}. Los
          ahorrantes con hasta {facts.fgdLimit}, el {facts.coopCovered} de los
          clientes, recuperaron todo, pero los pagos empezaron el{' '}
          {facts.coopRefunds}, tres meses y medio después.
          <Cite source={SOURCES.FINANCIERO_COOPESERVIDORES} /> Los{' '}
          {facts.coopExcessDepositors} ahorrantes que tenían más del tope
          recuperaron {facts.coopExcessRecovered} de lo que pasaba de{' '}
          {facts.fgdLimit}, y lo que no se recuperó sumó {facts.coopUnrecovered}
          .
          <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES} />
        </p>
        <p>
          Desyfin fue intervenida el {facts.desyfinIntervened}. Sus{' '}
          {facts.desyfinCovered} ahorrantes con hasta {facts.fgdLimit}{' '}
          recibieron su plata el {facts.desyfinPaid}, un año después, y los{' '}
          {facts.desyfinExcessDepositors} que tenían más del tope recibieron en
          un primer pago {facts.desyfinFirstPayment} del exceso.
          <Cite source={SOURCES.FINANCIERO_DESYFIN} />
        </p>
      </Callout>
      <Prose>
        <p>
          Las tasas cambian de una entidad a otra. Al cierre de{' '}
          {facts.netPeriod}, la tasa pasiva neta promedio en colones era{' '}
          {facts.netCooperatives} en las cooperativas y {facts.netBanks} en los
          bancos públicos y privados.
          <Cite source={SOURCES.FINANCIERO_CDP_COLONES} /> Una tasa por encima
          del promedio es una razón para revisar quién es la contraparte y hasta
          dónde llega la garantía.
        </p>
      </Prose>
    </LessonSection>
  )
}
