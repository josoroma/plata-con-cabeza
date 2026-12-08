import { TERMS } from '@/app/(es)/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MethodSection = () => (
  <LessonSection
    id='metodo'
    title='Una regla a la vez, escrita antes de entrar'
  >
    <Prose>
      <p>
        Cien operaciones hechas cada una con una idea distinta dejan un saldo y
        ninguna lección: cuando el saldo baja, nadie sabe cuál de las ideas
        falló. La práctica que sirve se parece más a un experimento. Fija casi
        todo y cambia una sola cosa a la vez.
      </p>
      <p>
        Para <Term term={TERMS.OPERAR_EN_PAPEL}>operar en papel</Term> con
        provecho, tres cosas se quedan quietas durante una racha de práctica: la
        clase de entrada, la regla escrita que la dispara y el riesgo por
        operación.
      </p>
      <p>
        Escoja una clase de entrada de las lecciones anteriores y quédese con
        ella por lo menos veinte operaciones. El selector «Plan de la entrada»
        del simulador ofrece cuatro: seguir la tendencia, operar una ruptura,
        esperar el regreso a la media o entrar con un patrón de velas. La quinta
        opción, «Sin plan», está ahí para que la bitácora muestre qué dejan las
        entradas por impulso.
      </p>
      <p>
        Antes de enviar cada orden, escriba en una línea qué vio, dónde va el
        stop y por qué ahí, y cuánto va a arriesgar. Si no la puede escribir,
        todavía no hay operación. Esa línea es la que permite revisar después:
        la bitácora dirá si las entradas que cumplían la regla dejaron plata en
        estas velas.
      </p>
      <p>
        El riesgo se fija como un porcentaje de la cuenta, por ejemplo 1%, y no
        cambia de una operación a otra. Con el riesgo fijo, todos los resultados
        se miden en la misma unidad, R, que es lo que se pierde si salta el
        stop. Una operación que toca el stop deja cerca de −1R y una que gana el
        doble de lo arriesgado deja +2R, sin importar el precio de la acción ni
        el tamaño de la cuenta.
      </p>
    </Prose>
    <Callout tone='idea' title='La línea que va antes de cada orden'>
      <p>
        «Compro: el precio cerró sobre la media de 20 velas después de tres
        velas de retroceso. Stop bajo el mínimo de las últimas diez velas.
        Objetivo a 2R. Riesgo: 1%.»
      </p>
      <p>
        Una frase así se puede verificar. Cualquiera que mire el gráfico sabe si
        se cumplía o no, y usted también, veinte operaciones después.
      </p>
    </Callout>
  </LessonSection>
)
