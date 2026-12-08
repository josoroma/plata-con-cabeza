import Link from 'next/link'

import { CutoffDrill } from '@/app/(es)/ia-y-agentes/components/cutoff-drill'
import { SOURCES, TERMS } from '@/app/(es)/ia-y-agentes/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MemorySection = () => (
  <LessonSection
    id='memoria'
    title='Un modelo que ya leyó el futuro no puede probarlo'
  >
    <Prose>
      <p>
        Un modelo de lenguaje aprende de textos escritos hasta su fecha de
        corte, y muchos de esos textos hablan de precios, datos económicos y
        resultados de empresas. Si un{' '}
        <Term term={TERMS.BACKTEST}>backtest</Term> le pide operar con titulares
        de 2021 a un modelo entrenado con textos de 2023, el modelo pudo haber
        leído qué pasó después de cada titular. Es como presentar un examen con
        las respuestas impresas en el libro de texto: el{' '}
        <Term term={TERMS.ANTICIPACION}>sesgo de anticipación</Term> queda
        dentro del modelo, donde no se ve.
      </p>
      <p>
        Lopez-Lira, Tang y Zhu midieron esa memoria en GPT-4o, cuya fecha de
        corte es octubre de 2023. El modelo recordaba algunos niveles exactos
        del S&amp;P 500, tasas de desempleo con un decimal y el crecimiento
        trimestral del PIB. Le pidieron ignorar todo lo posterior a 2010 y
        pronosticar hacia dónde iría el crecimiento trimestral del PIB: acertó
        97,6% antes de esa fecha y 98,0% después, contra cerca de 40% con datos
        posteriores a su corte real. Con transcripciones de llamadas de
        resultados sin nombres, cifras ni fechas, reconoció a la empresa en
        todas las llamadas de Apple, Meta y Microsoft, y acertó el trimestre y
        el año exactos en 93,2% de las de Apple.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG_ZHU} />
      </p>
      <p>
        Los agentes que operan con estos modelos heredan el problema. En el
        estudio Profit Mirage, Li y otros autores corrieron cinco sistemas de
        agentes publicados, todos con GPT-4o, en dos tramos en que el mercado
        subió parecido. El primero, del segundo al tercer trimestre de 2021, cae
        dentro de lo que el modelo leyó, y el mercado subió 13,79%. El segundo,
        del tercero al cuarto trimestre de 2024, cae fuera, y el mercado subió
        13,35%. En el tramo posterior al corte, la razón de Sharpe de los
        agentes cayó entre 51,48% y 62,23%, y su rendimiento total, entre 50,18%
        y 71,85%.
        <Cite source={SOURCES.PROFIT_MIRAGE} />
      </p>
      <p>
        Un resultado llamativo también puede caerse por los datos. Kim, Muhn y
        Nikolaev publicaron en 2024 que GPT-4 predecía mejor que los analistas
        la dirección de las utilidades a partir de estados financieros sin
        nombres. El 20 de febrero de 2025, los mismos autores retiraron el
        trabajo porque uno de ellos encontró inconsistencias en los datos y los
        análisis.
        <Cite source={SOURCES.KIM_MUHN_NIKOLAEV} /> Sus cifras todavía circulan;
        este curso no las usa.
      </p>
      <p>Una prueba con un modelo de lenguaje se juzga con cuatro preguntas:</p>
      <ul>
        <li>¿Qué versión del modelo se usó y cuál es su fecha de corte?</li>
        <li>¿Empieza todo el periodo de prueba después de esa fecha?</li>
        <li>
          ¿Se usó la misma versión de principio a fin? Repetir una prueba vieja
          con un modelo nuevo la vuelve a contaminar.
        </li>
        <li>¿Cobra comisiones, diferencial y deslizamiento?</li>
      </ul>
      <p>
        Los cuatro modelos actuales de Anthropic al 7 de diciembre de 2026
        (Fable 5.2, Opus 5.5, Sonnet 5.5 y Haiku 5.5) tienen fecha de corte en
        junio de 2026, así que una prueba con ellos sobre 2024 o 2025 cae dentro
        de lo que pudieron leer.
        <Cite source={SOURCES.MODELS_OVERVIEW} /> La única prueba que ningún
        modelo pudo haber leído es la que corre hacia adelante, por ejemplo en
        una cuenta de papel.
      </p>
    </Prose>
    <CutoffDrill />
    <Prose>
      <p>
        La lección{' '}
        <Link href='/backtesting'>Probar una estrategia sin engañarse</Link>{' '}
        repasa los demás sesgos de una prueba, como probar cientos de variantes
        hasta que una gane por suerte. La memoria del modelo se suma a esa
        lista.
      </p>
    </Prose>
  </LessonSection>
)
