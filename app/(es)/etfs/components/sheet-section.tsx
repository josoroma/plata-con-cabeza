import { SheetDrill } from '@/app/(es)/etfs/components/sheet-drill'
import { SOURCES } from '@/app/(es)/etfs/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const SheetSection = () => (
  <LessonSection id='ficha' title='La ficha responde seis preguntas'>
    <Prose>
      <p>
        Los emisores publican una ficha (fact sheet) de cada fondo. Lo esencial
        está en seis renglones: cuánto cobra (gastos corrientes o TER), qué
        copia (índice de referencia), dónde está constituido (domicilio, que
        también dicen las dos primeras letras del ISIN), qué hace con los
        dividendos (uso de los ingresos), qué tan bien copió su índice
        (rentabilidad del fondo frente a la del índice) y en qué bolsas y
        monedas se compra.
      </p>
      <p>
        Al comparar el fondo con su índice, revise qué versión del índice usa la
        ficha. MSCI publica sus índices en versión bruta y neta, y iShares
        compara IEFA e IEMG con la neta.
        <Cite source={SOURCES.ISHARES_IEFA} />
        <Cite source={SOURCES.ISHARES_IEMG} /> Frente a la versión bruta, un
        fondo parece quedar más atrás de lo que en realidad quedó.
      </p>
      <p>
        La ficha de la práctica es de un fondo inventado. Busque en ella lo que
        pide cada pregunta.
      </p>
    </Prose>
    <SheetDrill />
  </LessonSection>
)
