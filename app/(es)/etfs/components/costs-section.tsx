import { FeeDragSimulator } from '@/app/(es)/etfs/components/fee-drag-simulator'
import { SOURCES, TERMS } from '@/app/(es)/etfs/constants'
import { costFacts, evidenceFacts, factsDate } from '@/app/(es)/etfs/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const facts = costFacts()
  const evidence = evidenceFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='costos' title='Lo que se paga sin recibir factura'>
      <Prose>
        <p>
          El costo más visible de un ETF son sus{' '}
          <Term term={TERMS.GASTOS_CORRIENTES}>gastos corrientes</Term> (TER, o
          expense ratio en las páginas de Estados Unidos): un porcentaje anual
          que el fondo descuenta de su propio valor, día a día, sin mandarle un
          cobro. Al {asOf}, IVV cobraba {facts.ivvFee} al año y SPY{' '}
          {facts.spyFee}, los dos sobre el S&amp;P 500.
          <Cite source={SOURCES.ISHARES_IVV} />
          <Cite source={SOURCES.SSGA_SPY} /> Sobre {facts.balance}, eso da{' '}
          {facts.ivvDollars} y {facts.spyDollars} al año.
        </p>
        <p>
          Cada compra y cada venta pagan además el{' '}
          <Term term={TERMS.DIFERENCIAL}>diferencial</Term> (spread) entre el
          precio de compra y el de venta. Las páginas de IVV y SPY publican el
          suyo: la mediana de los 30 días anteriores era de {facts.ivvSpread} en
          IVV y de {facts.spySpread} en SPY.
          <Cite source={SOURCES.ISHARES_IVV} />
          <Cite source={SOURCES.SSGA_SPY} /> En los fondos europeos, que
          reparten su negociación entre varias bolsas, el diferencial en
          pantalla puede verse más ancho.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          El bróker cobra su propia comisión. Por ejemplo, en el plan de tarifa
          fija de Interactive Brokers, una compra de acciones o ETF de Estados
          Unidos paga {facts.perShare} por acción, con un mínimo de{' '}
          {facts.minimum} por orden.
          <Cite source={SOURCES.IBKR_COMISIONES} /> En una compra de{' '}
          {facts.smallOrder}, ese mínimo es el {facts.smallOrderShare} del
          monto.
        </p>
        <p>
          La{' '}
          <Term term={TERMS.DIFERENCIA_DE_SEGUIMIENTO}>
            diferencia de seguimiento
          </Term>{' '}
          (tracking difference) junta lo que pasa dentro del fondo: la comisión,
          los impuestos retenidos sobre los dividendos, los costos de negociar y
          lo que el fondo gana prestando valores. En los diez años que
          terminaron el {facts.trackingDate}, SPY rindió {facts.spyFund} anual
          en dólares, ya descontados sus costos, y el S&amp;P 500,{' '}
          {facts.spyIndex}: {facts.spyGap} puntos menos por año, algo más que su
          comisión de {facts.spyFee}.
          <Cite source={SOURCES.SSGA_SPY} />
        </p>
        <p>
          En los fondos de acciones del mundo entero o de mercados emergentes,
          los impuestos retenidos sobre los dividendos pueden pesar más que la
          comisión, y el TER no los muestra. MSCI publica cada índice en dos
          versiones: la bruta, con los dividendos completos, y la neta, después
          de esas retenciones. En 2025, en dólares, el MSCI ACWI rindió{' '}
          {facts.acwiGross} en la versión bruta y {facts.acwiNet} en la neta; el
          MSCI Emerging Markets, {facts.emGross} y {facts.emNet}.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.MSCI_EM} /> Son {facts.acwiGap} y {facts.emGap}{' '}
          puntos en un año, más que la comisión anual de ISAC ({facts.isacFee})
          o de EIMI ({facts.eimiFee}).
          <Cite source={SOURCES.JUSTETF_ISAC} />
          <Cite source={SOURCES.JUSTETF_EIMI} />
        </p>
        <p>
          La comisión se cobra cada año sobre todo el saldo, incluido lo que el
          fondo ya ganó, así que su efecto crece con el tiempo. El simulador
          compara dos fondos que rinden lo mismo antes de costos y solo cobran
          distinto.
        </p>
      </Prose>
      <FeeDragSimulator />
      <Prose>
        <h3>
          En 2025, la mayoría de los fondos activos quedó detrás de su índice
        </h3>
        <p>
          Un fondo de <Term term={TERMS.GESTION_ACTIVA}>gestión activa</Term>{' '}
          intenta superar a su índice escogiendo qué comprar y cuándo. S&amp;P
          Dow Jones Indices mide dos veces al año cuántos lo logran, en sus
          informes SPIVA. Según la nota de InvestmentNews sobre el informe de
          cierre de 2025, {evidence.largeCap2025} de los fondos activos de
          empresas grandes de Estados Unidos rindió menos que el S&amp;P 500 en
          2025, frente a {evidence.largeCap2024} en 2024. En el promedio de las
          categorías de fondos de acciones, la proporción fue de{' '}
          {evidence.equityAverage2025}.
          <Cite source={SOURCES.SPIVA_2025} /> Entre los de empresas grandes, en
          la primera mitad de 2026 fue {evidence.largeCapFirstHalf2026}, según
          un resumen del informe de medio año.
          <Cite source={SOURCES.SPIVA_MID_2026} />
        </p>
        <p>
          El índice no ganó en todas las categorías. Entre los fondos de
          empresas pequeñas, {evidence.smallCap2025} quedó por debajo de su
          referencia en 2025, así que ese año la mayoría le ganó.
          <Cite source={SOURCES.SPIVA_2025} /> Las cifras de un solo año cambian
          mucho de un periodo a otro y no bastan para juzgar la gestión activa.
          La comisión, en cambio, se conoce de antemano: un fondo que cobra un
          punto más al año necesita rendir, antes de costos, un punto más que el
          índice para terminar igual que un fondo indexado barato.
        </p>
      </Prose>
    </LessonSection>
  )
}
