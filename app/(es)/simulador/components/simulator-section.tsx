import { TradingDesk } from '@/app/(es)/simulador/components/trading-desk'
import { TERMS } from '@/app/(es)/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SimulatorSection = () => (
  <LessonSection
    id='simulador'
    title='Usted decide con la vela cerrada y entra en la siguiente'
  >
    <Prose>
      <p>
        Cada mercado del simulador trae 160 velas. Las primeras 40 ya están a la
        vista y las otras 120 se destapan a su ritmo: «Siguiente vela» muestra
        una más y «Avanzar 5» muestra cinco, salvo que una de ellas cierre su
        posición, porque ahí se detiene para que vea qué pasó. Lo que queda a la
        derecha de la última vela no está en la pantalla hasta que usted lo
        pide.
      </p>
      <p>
        El mercado lo escoge usted arriba. Hay cinco con nombre, y «Sorpresa»
        toma uno sin decirle cuál hasta la última vela. La cuenta empieza con
        US$10 000 ficticios y pasa de un mercado al siguiente con lo que haya
        ganado o perdido.
      </p>
      <p>
        Usted arma la orden con la última vela cerrada y el simulador la ejecuta
        como <Term term={TERMS.ORDEN_A_MERCADO}>orden a mercado</Term> en la
        apertura de la vela siguiente, que usted todavía no ha visto. A ese
        precio el simulador le suma, en una compra, o le resta, en una venta en
        corto, un <Term term={TERMS.DESLIZAMIENTO}>deslizamiento</Term> de
        US$0,03 por acción. Cada orden, de entrada o de salida, paga US$1 de
        comisión.
      </p>
      <p>
        Además del lado, la orden lleva un stop y, si usted quiere, un objetivo,
        los dos medidos desde el último cierre. El{' '}
        <Term term={TERMS.TAMANO}>tamaño de la posición</Term> sale con la
        cuenta de la lección de gestión de riesgo: el riesgo permitido en
        dólares entre el riesgo por acción. La tabla «Cómo sale el tamaño» hace
        la división paso a paso antes de enviar la orden, y el gráfico dibuja el
        stop y el objetivo previstos.
      </p>
      <p>
        Con la posición abierta, el simulador revisa el rango completo de cada
        vela nueva. Si llega al stop, la posición se cierra ahí con
        deslizamiento en contra; si llega al objetivo, se cierra en el objetivo.
        Si una vela toca los dos, la posición sale por el stop, porque con
        cuatro precios por vela no hay forma de saber cuál llegó primero. El
        caso caro es el <Term term={TERMS.HUECO}>hueco</Term>: la vela abre más
        allá del stop, nadie negoció al precio del stop y la{' '}
        <Term term={TERMS.ORDEN_STOP}>orden stop</Term> se ejecuta en esa
        apertura. Esa operación pierde más de 1R.
      </p>
      <p>
        Bajo el gráfico, el panel lleva el valor de la cuenta, el efectivo
        libre, la posición, el resultado sin realizar y el riesgo abierto, en
        dólares y en R. Con una posición abierta puede subir o bajar el stop,
        llevarlo a la entrada, quitar el objetivo o cerrar en la próxima
        apertura. La sesión se guarda en este navegador: si cierra la página, la
        encuentra donde la dejó.
      </p>
    </Prose>
    <TradingDesk />
    <Callout tone='cuidado' title='El stop que se corre'>
      <p>
        Mover el stop más lejos cuando el precio se le acerca convierte una
        pérdida de 1R en una de 2R o de 3R, y una sola de esas borra varias
        ganancias. El simulador deja hacerlo y lo anota: la bitácora guarda el
        riesgo más alto que tuvo cada operación, y el resumen de la sesión lo
        señala.
      </p>
    </Callout>
  </LessonSection>
)
