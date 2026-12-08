import { OrderSimulator } from '@/app/(es)/estrategias/components/order-simulator'
import { SOURCES, TERMS } from '@/app/(es)/estrategias/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OrdersSection = () => (
  <LessonSection
    id='ordenes'
    title='El tipo de orden decide si entra y a qué precio'
  >
    <Prose>
      <p>
        La regla dice cuándo entrar; la orden dice cómo. Con una{' '}
        <Term term={TERMS.ORDEN_MERCADO}>orden a mercado</Term> (market order)
        la compra es segura y el precio no: se ejecuta de inmediato al mejor
        precio disponible. Con una{' '}
        <Term term={TERMS.ORDEN_LIMITE}>orden límite</Term> (limit order) pasa
        al revés. El precio queda fijo como máximo, y la compra puede no ocurrir
        nunca.
      </p>
      <p>
        Una <Term term={TERMS.ORDEN_STOP}>orden stop</Term> (stop order) espera
        a que el precio llegue a un nivel y en ese momento se convierte en orden
        a mercado. Sirve para entrar en una ruptura, comprando cuando el precio
        supera un techo, y para salir de una posición con la pérdida acotada. La{' '}
        <Term term={TERMS.ORDEN_STOP_LIMITE}>orden stop-límite</Term>{' '}
        (stop-limit order) también espera el nivel, pero al llegar se convierte
        en orden límite: no paga más de lo fijado, aunque eso signifique
        quedarse sin comprar. Una{' '}
        <Term term={TERMS.BRACKET}>orden bracket</Term> envía la entrada junto
        con dos salidas, un stop de pérdida y un objetivo. La que se ejecuta
        primero cancela a la otra.
      </p>
      <p>
        Dos cosas separan el precio pedido del obtenido. Una es el diferencial,
        que paga toda orden que se ejecuta de inmediato. La otra es el{' '}
        <Term term={TERMS.HUECO}>hueco</Term> (gap): si una sesión abre lejos
        del cierre anterior, una orden stop se ejecuta al primer precio
        disponible, que puede estar bastante más allá del nivel fijado. En una
        entrada, ese salto encarece la compra. En una salida, hace perder más de
        lo que el plan había aceptado.
      </p>
      <p>
        El simulador muestra las sesiones previas y deja la orden puesta. Avance
        de sesión en sesión. Pruebe la orden stop con su nivel inicial, después
        la stop-límite con el mismo nivel y, al final, el bracket.
      </p>
    </Prose>
    <OrderSimulator />
    <Prose>
      <p>
        Con los valores iniciales, la orden stop compró por encima de su nivel,
        porque la sesión abrió con un salto. La stop-límite, con el mismo nivel,
        no compró nada y la subida siguió sin ella. El stop de pérdida del
        bracket vendió muy por debajo de lo planeado, después de un hueco a la
        baja. Ninguna orden gana en todo: la de mercado y la stop aseguran la
        ejecución y ceden el precio, y la límite y la stop-límite aseguran el
        precio y ceden la ejecución.
      </p>
      <p>
        El tipo de orden pesa en los resultados. En Taiwán, Barber, Lee, Liu y
        Odean revisaron el historial completo de operaciones de todos los
        inversionistas. La cartera agregada de las personas rindió 3,8 puntos
        porcentuales menos al año por operar, y casi toda esa pérdida vino de
        órdenes agresivas, las que se ejecutan de inmediato y pagan el
        diferencial.
        <Cite source={SOURCES.BARBER_2009} />
      </p>
      <p>
        Dónde se colocan los stops también importa. Osler estudió el libro de
        órdenes de un banco grande en el mercado de divisas: las órdenes para
        tomar ganancias se amontonaban en números redondos, y los stop loss,
        justo después de ellos. Eso ayuda a explicar por qué el precio suele
        acelerarse cuando cruza un número redondo, aunque la autora no afirma
        haber probado la causa.
        <Cite source={SOURCES.OSLER_2003} /> Un stop puesto justo después de un
        número redondo puede ejecutarse en medio de ese movimiento rápido, con
        más deslizamiento.
      </p>
    </Prose>
    <Callout title='Un hueco no se evita gratis'>
      <p>
        Algunos proveedores de{' '}
        <Term term={TERMS.CFD}>contratos por diferencias (CFD)</Term> ofrecen un
        stop garantizado, que vende al nivel fijado aunque el precio salte. Al 6
        de diciembre de 2026, IG lo ofrecía en su sitio del Reino Unido a cambio
        de una prima que cobra si el stop se activa.
        <Cite source={SOURCES.IG_CHARGES} /> Usar una stop-límite para salir
        tiene el riesgo opuesto: si el precio salta por debajo del límite, la
        orden no vende y la posición queda abierta mientras el precio sigue
        bajando.
      </p>
    </Callout>
  </LessonSection>
)
