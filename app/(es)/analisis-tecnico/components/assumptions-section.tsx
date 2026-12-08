import Link from 'next/link'

import {
  ASSUMPTION_COLUMNS,
  ASSUMPTION_ROWS,
  TERMS,
} from '@/app/(es)/analisis-tecnico/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AssumptionsSection = () => (
  <LessonSection id='supuestos' title='Qué supone y qué no promete'>
    <Prose>
      <p>
        El <Term term={TERMS.ANALISIS_TECNICO}>análisis técnico</Term> trabaja
        con dos datos: el precio y el volumen que ya se negociaron. Con ellos
        intenta responder cuatro preguntas. Hacia dónde se ha movido el precio,
        dónde se detuvo antes, con cuánta fuerza se mueve y cuánta negociación
        acompañó el movimiento.
      </p>
      <p>
        Detrás de esas respuestas hay tres supuestos, cada uno con su límite.
      </p>
    </Prose>
    <FigureFrame kind='Comparación' title='Tres supuestos y lo que no dicen'>
      <CompareTable
        caption='Lo que supone el análisis técnico sobre el precio, la tendencia y la repetición, y lo que no afirma de cada uno'
        rowHeader='Supuesto'
        columns={ASSUMPTION_COLUMNS}
        rows={ASSUMPTION_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        Por eso una lectura técnica se escribe como un escenario con el precio
        que la desmentiría. «La serie viene dejando mínimos cada vez más altos;
        mientras no cierre por debajo de 98, la subida sigue en pie» describe lo
        que pasó y dice qué lo cambiaría. Nada en esa frase dice cuánto va a
        subir el precio, ni si va a subir.
      </p>
      <p>
        Ese precio de invalidación es también el lugar natural de una orden de
        salida. La lección de{' '}
        <Link href='/gestion-de-riesgo'>gestión de riesgo</Link> explica cómo
        usarlo para decidir el tamaño de cada operación.
      </p>
    </Prose>
  </LessonSection>
)
