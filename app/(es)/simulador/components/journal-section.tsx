import { TradeJournal } from '@/app/(es)/simulador/components/trade-journal'
import { TERMS } from '@/app/(es)/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const JournalSection = () => (
  <LessonSection
    id='bitacora'
    title='La bitácora se lee en R y de veinte en veinte'
  >
    <Prose>
      <p>
        Cada operación cerrada queda en la{' '}
        <Term term={TERMS.BITACORA}>bitácora</Term> con su lado, su plan, la
        entrada, la salida, el resultado en dólares y en R, y el motivo de la
        salida: stop, objetivo, cierre manual o fin de sesión. El resultado en R
        es lo que dejó la operación, ya con comisiones y deslizamiento, dividido
        entre lo que arriesgaba al entrar.
      </p>
      <p>
        Una operación sola dice poco. Lea la bitácora por grupos de por lo menos
        veinte operaciones hechas con el mismo plan; con cinco o seis, una sola
        ganancia grande mueve todo el promedio. En cada grupo cuentan el
        porcentaje de aciertos, la ganancia media y la pérdida media, y la{' '}
        <Term term={TERMS.ESPERANZA}>esperanza</Term> los junta en un número: el
        promedio de R por operación. Si sale negativa, la regla perdió plata en
        estas velas aunque haya acertado seguido.
      </p>
      <p>
        La tabla «Esperanza por plan de entrada» separa los resultados según la
        etiqueta que usted puso en cada orden. La curva muestra el resultado
        acumulado en dólares después de cada operación, y sus bajadas dicen
        cuánto tuvo que aguantar la cuenta entre un máximo y el siguiente.
      </p>
      <p>
        El último número del cuadro compara la sesión en curso con no hacer casi
        nada: comprar en la primera vela en que se puede operar y quedarse hasta
        el final. Si sesión tras sesión sus operaciones quedan por debajo de esa
        compra quieta, entrar y salir no le agregó nada en esos mercados.
      </p>
    </Prose>
    <TradeJournal />
    <Callout tone='idea' title='Lo que la bitácora no puede anotar'>
      <p>
        La bitácora guarda números. La razón de cada entrada y lo que usted
        sintió al cerrarla van en su libreta: la línea que escribió antes de la
        orden y otra al salir, con lo que haría distinto. Al revisar un grupo de
        veinte, esas líneas dicen cuáles pérdidas siguieron la regla y cuáles
        no.
      </p>
    </Callout>
  </LessonSection>
)
