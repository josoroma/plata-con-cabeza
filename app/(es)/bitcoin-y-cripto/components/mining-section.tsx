import { MiningDemo } from '@/app/(es)/bitcoin-y-cripto/components/mining-demo'
import { SOURCES, TERMS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MiningSection = () => (
  <LessonSection id='mineria' title='Cómo se cierra un bloque'>
    <Prose>
      <p>
        Alguien tiene que decidir cuáles transacciones entran al siguiente
        bloque. En Bitcoin lo decide una competencia llamada{' '}
        <Term term={TERMS.PRUEBA_DE_TRABAJO}>prueba de trabajo</Term>. Los
        mineros arman un bloque candidato y buscan un número, el nonce, que
        junto con el contenido produzca un <Term term={TERMS.HASH}>hash</Term>{' '}
        por debajo de cierto límite.
        <Cite source={SOURCES.DEV_GUIDE_CHAIN} />
      </p>
      <p>
        Un hash es una huella digital del contenido. Cambia por completo si
        cambia un solo carácter, y no existe forma de calcular hacia atrás qué
        contenido produce una huella dada. Lo único que se puede hacer es probar
        un nonce tras otro.
      </p>
      <p>
        El primero que encuentra un nonce válido publica el bloque y cobra las
        monedas nuevas más las comisiones. Cada 2 016 bloques, unas dos semanas,
        la red ajusta la dificultad para que el promedio siga en diez minutos
        por bloque, sin importar cuántas máquinas compitan.
        <Cite source={SOURCES.DEV_GUIDE_CHAIN} />
      </p>
      <p>
        Abajo puede minar un bloque de juguete. Usa SHA-256, la misma función de
        Bitcoin, con una dificultad incomparablemente menor. Mine el bloque y
        después cambie el contenido.
      </p>
    </Prose>
    <MiningDemo />
    <Prose>
      <p>
        Ese trabajo consume electricidad real. El índice de la Universidad de
        Cambridge estimaba el 6 de diciembre de 2026 un consumo de 144,6 TWh al
        año, con un rango de 78,3 a 227,5 TWh según los supuestos.
        <Cite source={SOURCES.CBECI} /> El gasto es lo que vuelve caro
        falsificar el registro. También es la crítica ambiental más repetida
        contra Bitcoin.
      </p>
    </Prose>
    <Callout title='Qué cambia esto para quien solo quiere comprar'>
      <p>
        Un pago queda más firme con cada bloque que se agrega encima del suyo.
        <Cite source={SOURCES.WHITE_PAPER} /> Por eso las plataformas esperan
        varias confirmaciones antes de acreditar un depósito, y por eso un envío
        confirmado no se puede deshacer. No hay a quién pedirle el reverso.
      </p>
    </Callout>
  </LessonSection>
)
