import Link from 'next/link'

import { PositionSizer } from '@/app/(es)/gestion-de-riesgo/components/position-sizer'
import { TERMS } from '@/app/(es)/gestion-de-riesgo/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RiskSection = () => (
  <LessonSection id='riesgo' title='El riesgo se fija antes de entrar'>
    <Prose>
      <p>
        Toda operación tiene un precio en el que la idea queda desmentida. Si el
        precio llega ahí, usted vende y acepta la pérdida. La distancia entre la
        entrada y ese precio, multiplicada por las unidades que compró, es la
        plata que arriesga. Ese monto se decide antes de comprar, cuando todavía
        no hay una posición abierta que apure la decisión.
      </p>
      <p>
        Una forma de fijar ese monto es usar un{' '}
        <Term term={TERMS.RIESGO_POR_OPERACION}>riesgo por operación</Term>{' '}
        fijo: una parte pequeña de la cuenta que usted acepta perder cada vez.
        Una convención muy repetida entre quienes operan es el 1%, y su lógica
        es aritmética: con 1% por operación, diez pérdidas seguidas se llevan
        9,6% de la cuenta; con 5%, se llevan 40,1%. Qué porcentaje usar depende
        de la cuenta y del método de cada quien.
      </p>
      <p>
        Con el riesgo fijado, el{' '}
        <Term term={TERMS.TAMANO_DE_POSICION}>tamaño de la posición</Term> sale
        de una división: unidades = plata en riesgo ÷ distancia al stop. En una
        cuenta de ₡2 500 000 con 1% de riesgo, la operación puede perder
        ₡25 000. Si la entrada es a ₡25 000 y el stop a ₡23 750, cada unidad
        arriesga ₡1 250 y caben 20 unidades. La posición vale ₡500 000, la
        quinta parte de la cuenta, y lo que está en juego son ₡25 000.
      </p>
    </Prose>
    <PositionSizer />
    <Prose>
      <p>
        El orden importa: primero el stop, después el tamaño. Un stop lejano
        deja menos unidades y uno cercano deja más, hasta que la posición vale
        más que la cuenta y solo se puede abrir con plata prestada. Acercar el
        stop para que quepan más unidades cambia el lugar donde la idea se da
        por equivocada, y eso ya es otra operación.
      </p>
      <p>
        La misma división sirve para algo que usted piensa conservar sin stop,
        como un fondo o una criptomoneda. Ahí la distancia es la caída que
        considera posible. Si acepta perder ₡200 000 de unos ahorros de
        ₡5 000 000 y supone que el activo puede caer a la mitad, la cuenta da
        una posición de ₡400 000: con ella, una caída de 50% cuesta lo que usted
        aceptó. La lección de{' '}
        <Link href='/bitcoin-y-cripto'>Bitcoin y cripto</Link> repasa las caídas
        más grandes de Bitcoin.
      </p>
    </Prose>
  </LessonSection>
)
