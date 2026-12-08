import Link from 'next/link'

import { CapWeightLab } from '@/app/(es)/mercados-e-indices/components/cap-weight-lab'
import { SOURCES, TERMS } from '@/app/(es)/mercados-e-indices/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IndexSection = () => (
  <LessonSection id='indices' title='Un índice es una lista con pesos'>
    <Prose>
      <p>
        Para saber cómo le fue «a la bolsa» en un día hay que resumir miles de
        precios en un número. Un{' '}
        <Term term={TERMS.INDICE}>índice bursátil</Term> lo hace con dos
        decisiones: qué empresas entran y cuánto pesa cada una. El índice es un
        cálculo que publica un proveedor, y nadie puede comprarlo directamente.
        Lo que se compra es un fondo que lo copia, como los que explica la
        lección sobre <Link href='/etfs'>ETF</Link>.
      </p>
      <p>
        El S&amp;P 500, el Nasdaq-100 y los índices mundiales de MSCI y FTSE
        pesan a las empresas por su capitalización bursátil: la que vale diez
        veces más pesa diez veces más. A eso se le llama{' '}
        <Term term={TERMS.PONDERACION}>ponderación por capitalización</Term>. El
        cálculo suele contar solo el{' '}
        <Term term={TERMS.FLOTANTE}>capital flotante</Term>, las acciones que
        circulan entre el público, sin las que guardan los fundadores o un
        gobierno. Así lo hacen el S&amp;P 500 y el Nasdaq-100.
        <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        <Cite source={SOURCES.NASDAQ100_PRICE} />
      </p>
      <p>
        Ese método tiene una consecuencia práctica. Cuando una acción sube, su
        valor de mercado crece y su peso en el índice sube con él, sin que nadie
        tenga que comprar ni vender. El índice termina moviéndose sobre todo con
        sus empresas más grandes.
      </p>
      <p>
        El laboratorio tiene seis empresas inventadas, cada una con el
        rendimiento que tuvo en un año. Cambie el tamaño de cualquiera y fíjese
        en cuánto del resultado depende de las dos primeras.
      </p>
    </Prose>
    <CapWeightLab />
    <Prose>
      <p>
        Con los valores iniciales, el índice subió mucho más que el promedio de
        sus empresas, aunque dos de las seis bajaron en el año. Si lleva a
        Transportes Guaria al máximo y a Volcán Chips al mínimo, el índice
        termina en negativo aunque cuatro empresas hayan subido. Un índice por
        capitalización cuenta lo que pasó con la plata invertida, que está sobre
        todo en las empresas grandes. Lo que le pasó a la empresa típica es otra
        pregunta.
      </p>
      <p>
        A un fondo le cuesta poco copiar un índice así, porque los pesos se
        ajustan solos con los precios. A cambio, cuando pocas empresas suben
        mucho más que el resto, quien tiene el índice queda con buena parte de
        su plata en esas pocas.
      </p>
    </Prose>
  </LessonSection>
)
