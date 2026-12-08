import { ArbitrageDemo } from '@/app/(es)/etfs/components/arbitrage-demo'
import { SOURCES, TERMS } from '@/app/(es)/etfs/constants'
import { closedFundFacts } from '@/app/(es)/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => {
  const facts = closedFundFacts()

  return (
    <LessonSection id='precio' title='Por qué el precio sigue a la canasta'>
      <Prose>
        <p>
          Un ETF tiene dos números. El precio lo fijan compradores y vendedores
          en bolsa, operación por operación. El valor liquidativo lo calcula el
          fondo con el precio de lo que tiene adentro. Cuando el precio queda
          por encima del valor de la canasta, el ETF cotiza con{' '}
          <Term term={TERMS.PRIMA_Y_DESCUENTO}>prima</Term>; cuando queda por
          debajo, con descuento.
        </p>
        <p>
          La distancia no crece mucho gracias a los{' '}
          <Term term={TERMS.PARTICIPANTE_AUTORIZADO}>
            participantes autorizados
          </Term>
          : instituciones financieras grandes con un contrato para crear y
          reembolsar participaciones del fondo en bloques grandes. Le entregan
          al fondo la canasta de valores, efectivo o ambos, y reciben
          participaciones nuevas, o hacen el camino inverso.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          Si el ETF cotiza con prima, al participante autorizado le sirve
          comprar las acciones de la canasta, cambiarlas al fondo por
          participaciones nuevas y venderlas en bolsa. Esa oferta adicional
          empuja el precio hacia abajo. Con descuento hace lo contrario: compra
          participaciones en bolsa, las reembolsa a cambio de las acciones y
          vende las acciones. Los costos de negociar, el tiempo y el riesgo
          limitan ese arbitraje, así que el precio no siempre calza con el valor
          de la canasta.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          En el laboratorio, elija una prima o un descuento de partida y un
          costo de arbitrar, y avance ronda por ronda.
        </p>
      </Prose>
      <ArbitrageDemo />
      <Callout
        tone='cuidado'
        title='Una orden a mercado acepta cualquier precio'
      >
        <p>
          Una <Term term={TERMS.ORDEN_MERCADO}>orden a mercado</Term> (market
          order) compra al mejor precio que haya en pantalla en ese momento. Si
          el fondo se negocia poco o el mercado se mueve rápido, ese precio
          puede quedar lejos del valor de la canasta, y usted paga la
          diferencia. Una <Term term={TERMS.ORDEN_LIMITE}>orden límite</Term>{' '}
          (limit order) fija el precio máximo que usted acepta pagar; a cambio,
          puede quedarse sin ejecutar.
        </p>
      </Callout>
      <Callout
        tone='tico'
        title='Sin reembolso, el precio se despega del valor'
      >
        <p>
          Las participaciones de un fondo cerrado local no se crean ni se
          reembolsan a pedido: solo cambian de dueño en bolsa.
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> Sin ese arbitraje,
          el precio puede alejarse mucho del valor contable. Después de una
          transacción del {facts.date}, cada participación del fondo
          inmobiliario no diversificado de BCR SAFI pasó de {facts.before} a{' '}
          {facts.after} en libros, mientras el precio en bolsa seguía en{' '}
          {facts.price}, {facts.discount} por debajo.
          <Cite source={SOURCES.NACION_BCR_FONDO} /> Es un caso extremo, de un
          solo fondo.
        </p>
      </Callout>
    </LessonSection>
  )
}
