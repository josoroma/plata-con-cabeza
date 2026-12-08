import Link from 'next/link'

import { CostLab } from '@/app/(es)/estrategias/components/cost-lab'
import {
  SOURCES,
  STYLE_COLUMNS,
  STYLE_ROWS,
  TERMS,
} from '@/app/(es)/estrategias/constants'
import { styleFacts } from '@/app/(es)/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StylesSection = () => {
  const facts = styleFacts()

  return (
    <LessonSection
      id='estilos'
      title='El plazo decide el tiempo, el capital y el costo'
    >
      <Prose>
        <p>
          Los estilos de trading se distinguen por cuánto dura cada operación.
          El <Term term={TERMS.SCALPING}>scalping</Term> busca movimientos de
          segundos o minutos. El{' '}
          <Term term={TERMS.DAY_TRADING}>day trading</Term>, o trading intradía,
          abre y cierra todo dentro de la misma sesión. El{' '}
          <Term term={TERMS.SWING}>swing trading</Term> sostiene cada posición
          de dos días a pocas semanas, y el{' '}
          <Term term={TERMS.POSICION}>trading de posición</Term>, de semanas a
          meses.
        </p>
        <p>
          Del plazo depende casi todo lo demás. Define la{' '}
          <Term term={TERMS.TEMPORALIDAD}>temporalidad</Term> del gráfico que se
          mira, las horas que pide, cuánto pesan los costos y qué puede pasar
          mientras el mercado está cerrado. La lección de{' '}
          <Link href='/velas'>velas japonesas</Link> muestra cómo cambia el
          dibujo de un mismo precio con la temporalidad.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Cuatro plazos, cuatro maneras de operar'
        caption='Rangos habituales, no definiciones oficiales. Una misma persona puede combinar estilos en cuentas distintas.'
      >
        <CompareTable
          caption='Rasgos de cada estilo de trading según cuánto dura cada operación'
          rowHeader='Rasgo'
          columns={STYLE_COLUMNS}
          rows={STYLE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          El tiempo es el primer costo. Para hacer scalping o day trading con
          acciones de Estados Unidos hay que estar frente a la pantalla durante
          la sesión de ese mercado, que en Costa Rica cae en horas de oficina.
          Una revisión diaria o semanal, como la del swing o la del trading de
          posición, se puede hacer con el mercado cerrado, a cambio de cargar
          con lo que pase de un día para otro.
        </p>
        <p>
          El segundo costo se paga en cada operación, una vez al entrar y otra
          al salir. Está la comisión, cuando la hay. Está el{' '}
          <Term term={TERMS.DIFERENCIAL}>diferencial de compra y venta</Term>{' '}
          (bid-ask spread): quien compra de inmediato paga el mejor precio al
          que alguien vende, que siempre está un poco por encima del mejor
          precio al que alguien compra. Y está el{' '}
          <Term term={TERMS.DESLIZAMIENTO}>deslizamiento</Term> (slippage), la
          distancia entre el precio que se esperaba y el que se obtuvo.
        </p>
        <p>
          Al 6 de diciembre de 2026, Interactive Brokers cobraba en su plan IBKR
          Pro de tarifa fija {facts.perShare} por acción, con un mínimo de{' '}
          {facts.minOrder} por orden, para acciones y ETF de Estados Unidos.
          <Cite source={SOURCES.IBKR_COMMISSIONS} /> Con órdenes pequeñas manda
          el mínimo: comprar y vender {facts.exampleShares} acciones cuesta{' '}
          {facts.exampleRoundTrip} en comisiones, aunque la tarifa por acción
          sumaría solo {facts.examplePerShare} por orden. Hapi no cobraba
          comisión en su plan Standard, pero sí un cargo de liquidación
          (clearing fee) de {facts.clearing} por cada orden de acciones enteras.
          <Cite source={SOURCES.HAPI_FEES} />
        </p>
        <p>
          El laboratorio suma esos costos durante un año. Arranca con la
          comisión mínima de IBKR y con un supuesto para el diferencial y el
          deslizamiento. Mueva la cantidad de operaciones por mes y mire el
          rendimiento que la cuenta necesita solo para quedar en cero.
        </p>
      </Prose>
      <CostLab />
      <Prose>
        <p>
          El costo crece en línea recta con la cantidad de operaciones, y nada
          garantiza que la ventaja crezca igual. Barber y Odean estudiaron{' '}
          {facts.households} hogares con cuenta en una casa de bolsa de
          descuento de Estados Unidos entre 1991 y 1996. Los que más operaban
          ganaron {facts.activeReturn} al año, cuando el mercado rindió{' '}
          {facts.marketReturn} al año en el mismo periodo, y la diferencia vino
          sobre todo de los costos de operar tanto.
          <Cite source={SOURCES.BARBER_ODEAN_2000} /> Las comisiones de esos
          años eran mucho más altas que las de hoy. La mecánica sigue igual:
          cada operación tiene que ganarle primero a su propio costo.
        </p>
        <p>
          Queda el capital mínimo. En Estados Unidos, una cuenta de margen que
          las reglas de FINRA marcaban como pattern day trader, por su cantidad
          de operaciones intradía, necesitaba {facts.pdtEquity} de patrimonio.
          La Regulatory Notice 26-10 eliminó esa designación y ese mínimo: el
          cambio rige desde el 4 de junio de 2026 y los brókers tienen hasta el
          20 de octubre de 2027 para aplicarlo.
          <Cite source={SOURCES.FINRA_26_10} /> Al 6 de diciembre de 2026,
          algunos podían seguir aplicando la regla anterior, así que revise la
          fecha en que su bróker hace el cambio. Para comprar con margen sigue
          haciendo falta un patrimonio de {facts.marginEquity}.
          <Cite source={SOURCES.FINRA_4210} /> Que sea más fácil operar seguido
          no cambia cómo les fue a quienes lo hicieron.
        </p>
      </Prose>
      <Callout
        tone='dato'
        title='Los impuestos también cuentan las operaciones'
      >
        <p>
          Al 6 de diciembre de 2026, la Ley 9635 grava con {facts.capitalGains}{' '}
          las ganancias de capital de fuente costarricense. Una pérdida de
          capital solo se puede restar de ganancias de capital: de las que
          pagaron el impuesto en los 12 meses anteriores, pidiendo la
          devolución, o de las de los tres años siguientes.
          <Cite source={SOURCES.LEY_9635} /> Las ganancias de una persona en una
          cuenta con un bróker del exterior quedan fuera de ese impuesto, porque
          la Ley 10381 define la fuente costarricense por territorio.
          <Cite source={SOURCES.LEY_10381} />
        </p>
        <p>
          El proyecto de ley 25.796, presentado el 22 de setiembre de 2026,
          llevaría las ganancias de fuente extranjera de los residentes a ese
          mismo impuesto y no reconocería las pérdidas en activos del exterior.
          Estaba en la Comisión de Asuntos Hacendarios, sin dictamen.
          <Cite source={SOURCES.EXPEDIENTE_25796} />
          <Cite source={SOURCES.KPMG_25796} /> Si se aprobara así, quien opera
          seguido pagaría sobre sus ganancias sin poder restar sus pérdidas de
          esas cuentas. La lección{' '}
          <Link href='/costa-rica'>Invertir desde Costa Rica</Link> explica el
          régimen completo. Confirme su caso con un profesional.
        </p>
      </Callout>
    </LessonSection>
  )
}
