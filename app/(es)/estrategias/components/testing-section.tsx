import { TrapDrill } from '@/app/(es)/estrategias/components/trap-drill'
import { SOURCES, TERMS } from '@/app/(es)/estrategias/constants'
import { testingFacts } from '@/app/(es)/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TestingSection = () => {
  const facts = testingFacts()

  return (
    <LessonSection
      id='pruebas'
      title='Una prueba honesta busca dónde falla la regla'
    >
      <Prose>
        <p>
          Un <Term term={TERMS.BACKTEST}>backtest</Term> aplica una regla a
          precios pasados para ver qué operaciones habría tomado y cómo habrían
          terminado. Permite juntar cientos de operaciones sin arriesgar un
          colón, y también es la manera más fácil de engañarse con una regla.
          Hay cuatro trampas conocidas.
        </p>
        <h3>Pocas operaciones no separan una regla de una racha</h3>
        <p>
          Una regla sin ninguna ventaja, que acierta la mitad de las veces como
          una moneda, gana {facts.luckWins} o más de {facts.luckTrades}{' '}
          operaciones con una probabilidad de {facts.luckChance}, más o menos
          una vez de cada seis. Con cien operaciones la suerte pesa menos, pero
          si todas vienen del mismo tipo de mercado, el resultado describe ese
          mercado tanto como la regla.
        </p>
        <h3>La mejor combinación del pasado puede ser casualidad</h3>
        <p>
          Quien prueba muchas combinaciones de parámetros y se queda con la que
          mejor calzó con el pasado cae en el{' '}
          <Term term={TERMS.SOBREAJUSTE}>sobreajuste</Term>. Entre suficientes
          intentos, alguno calza por casualidad. La defensa es apartar desde el
          principio un tramo de datos{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>fuera de muestra</Term> que no se
          usa para afinar nada, y probar la regla ahí una sola vez, al final.
        </p>
        <p>
          Ni así hay garantía. McLean y Pontiff estudiaron {facts.predictors}{' '}
          predictores del rendimiento de acciones publicados en revistas
          académicas. Sus carteras rindieron {facts.outOfSample} menos fuera de
          la muestra original y {facts.postPublication} menos después de la
          publicación, y eso antes de costos.
          <Cite source={SOURCES.MCLEAN_PONTIFF_2016} />
        </p>
        <h3>La prueba solo puede usar lo que ya se sabía</h3>
        <p>
          Una prueba con{' '}
          <Term term={TERMS.ANTICIPACION}>sesgo de anticipación</Term>{' '}
          (look-ahead bias) usa un dato que en vivo todavía no existía. El caso
          más simple es calcular la señal con el cierre del día y comprar a ese
          mismo cierre. Por eso las tres reglas del laboratorio de familias leen
          la señal al cierre y compran en la apertura siguiente.
        </p>
        <h3>La lista de hoy deja por fuera a las que quebraron</h3>
        <p>
          Probar sobre la lista de acciones que existen hoy introduce un{' '}
          <Term term={TERMS.SUPERVIVENCIA}>sesgo de supervivencia</Term>. Esa
          lista deja por fuera a las empresas que quebraron o salieron del
          índice, que son justo las que más castigan a una regla que compra
          caídas.
        </p>
        <p>
          Los anuncios de la práctica son inventados, con el tono de una
          publicidad. Busque en cada uno la trampa principal.
        </p>
      </Prose>
      <TrapDrill />
      <Callout tone='cuidado' title='Una curva de ganancias no es un historial'>
        <p>
          En Estados Unidos, la regla 4.41 de la Commodity Futures Trading
          Commission obliga a quien muestra resultados simulados de un asesor o
          de un fondo de futuros a advertir que no corresponden a operaciones
          reales, que suelen diseñarse mirando hacia atrás y que nada garantiza
          resultados parecidos en una cuenta.
          <Cite source={SOURCES.CFTC_4_41} /> Un curso, un grupo de señales o un
          video que muestra una curva de ganancias sin decir cuántas operaciones
          tiene, en qué mercados se midió y si hubo un tramo fuera de muestra no
          da lo necesario para juzgarla. Lo mismo vale para un mes ganador en
          una cuenta demo: sirve para practicar órdenes y bitácora, no para
          probar que una regla tiene ventaja.
        </p>
      </Callout>
    </LessonSection>
  )
}
