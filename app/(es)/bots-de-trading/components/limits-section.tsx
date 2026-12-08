import Link from 'next/link'

import { RunawayLab } from '@/app/(es)/bots-de-trading/components/runaway-lab'
import { SOURCES, TERMS } from '@/app/(es)/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LimitsSection = () => (
  <LessonSection
    id='limites'
    title='Los límites se escriben antes de la primera orden'
  >
    <Prose>
      <p>
        Un bot repite un error a la velocidad de la máquina, y nadie alcanza a
        revisar cada orden. Por eso los límites se fijan antes de encenderlo y
        se escriben aparte de la estrategia, donde la señal no pueda
        saltárselos.
      </p>
      <p>
        Los <Term term={TERMS.CONTROLES_PREVIOS}>controles previos</Term>{' '}
        revisan cada orden antes de que salga:
      </p>
      <ul>
        <li>tamaño y valor máximos por orden;</li>
        <li>
          un <Term term={TERMS.COLLAR}>collar de precios</Term>, que rechaza una
          orden con un precio demasiado lejos del último;
        </li>
        <li>posición máxima por activo y en total;</li>
        <li>
          pérdida máxima del día: al llegar a ella, el bot cancela lo pendiente,
          no abre nada nuevo y espera a una persona;
        </li>
        <li>
          un tope de órdenes por minuto, muy por debajo del límite que ponga el
          bróker;
        </li>
        <li>un identificador propio para cada orden, contra los duplicados.</li>
      </ul>
      <p>
        Las reglas europeas piden casi la misma lista a las empresas que operan
        con algoritmos, y agregan una más: después de cierto número de
        ejecuciones repetidas, el sistema se apaga solo hasta que una persona lo
        vuelve a encender.
        <Cite source={SOURCES.RTS_6} />
      </p>
      <p>
        Encima de esos controles van dos mecanismos para cuando algo se sale de
        lo previsto. El{' '}
        <Term term={TERMS.INTERRUPTOR}>interruptor de emergencia</Term> cancela
        todo lo pendiente, cierra la posición si hace falta y deja el bot
        apagado. El <Term term={TERMS.LATIDO}>latido</Term> es la señal con la
        que el bot avisa que sigue vivo: si deja de llegar, alguien se entera o
        la plataforma actúa sola. En Kraken, el bot puede activar una cuenta
        regresiva, y si no la renueva a tiempo, la plataforma cancela todas sus
        órdenes abiertas.
        <Cite source={SOURCES.KRAKEN_CANCELAR} />
      </p>
      <p>
        <Term term={TERMS.OPERAR_EN_PAPEL}>Operar en papel</Term> antes de usar
        plata real prueba la conexión, los límites y el interruptor sin
        arriesgar nada, aunque tiene sus propias limitaciones: la cuenta de
        papel de Alpaca no simula el impacto de las órdenes en el precio, el{' '}
        <Term term={TERMS.DESLIZAMIENTO}>deslizamiento</Term> por demora, las
        comisiones regulatorias ni los dividendos, y llena solo una parte de la
        orden, al azar, cerca de una de cada diez veces.
        <Cite source={SOURCES.ALPACA_PAPEL} /> La lección{' '}
        <Link href='/simulador#limites'>Simulador de trading</Link> repasa lo
        que la plata de mentira no enseña.
      </p>
      <h3>Knight Capital: 45 minutos sin interruptor</h3>
      <p>
        Desde el 27 de julio de 2012, Knight Capital, un intermediario de
        acciones de Estados Unidos, fue instalando por etapas código nuevo en
        los ocho servidores de su sistema de órdenes. Un técnico no lo copió en
        uno de ellos, nadie revisó la instalación y ningún procedimiento escrito
        lo exigía. En ese servidor, una señal reutilizada despertó un programa
        viejo, sin uso desde 2003.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
      <p>
        El 1 de agosto, al abrir el mercado, ese servidor convirtió 212 órdenes
        pequeñas de clientes en millones de órdenes: 4 millones de ejecuciones
        en 154 acciones distintas, por más de 397 millones de títulos, en unos
        45 minutos. Knight quedó con posiciones que no quería, de unos 3 500
        millones de dólares compradas en 80 acciones y 3 150 millones vendidas
        en corto en otras 74, y perdió 460 millones de dólares.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
      <p>
        El simulador repite el error en pequeño. Un bot debía comprar 20
        acciones una sola vez, pero olvida que ya compró y repite la compra cada
        10 segundos durante una hora. Cada control que encienda frena una parte
        del daño.
      </p>
    </Prose>
    <RunawayLab />
    <Prose>
      <p>
        Con la posición máxima, el error muere en la segunda compra. El tope de
        órdenes apaga el bot en segundos, pero deja abierto lo que ya compró. La
        pérdida máxima del día solo actúa cuando la pérdida ya existe, y el
        interruptor depende de que usted vea la alerta: con media hora de
        reacción, llega tarde. Del lado del bróker, el control de crédito
        rechazó compras solo cuando se acabó el efectivo.
      </p>
    </Prose>
  </LessonSection>
)
