import Link from 'next/link'

import { OverfitLab } from '@/app/(es)/backtesting/components/overfit-lab'
import { SOURCES, STW_COLUMNS, TERMS } from '@/app/(es)/backtesting/constants'
import { trialsView } from '@/app/(es)/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TrialsSection = () => {
  const { facts, rules } = trialsView()

  return (
    <LessonSection
      id='intentos'
      title='Suficientes intentos fabrican un ganador'
    >
      <Prose>
        <p>
          Probar una idea casi nunca es probar una sola regla. Quien busca el
          mejor cruce de medias móviles prueba distintos largos para cada media,
          con y sin filtros, en varios mercados. Una cuadrícula de{' '}
          {facts.gridParameters} parámetros con {facts.gridValues} valores cada
          uno ya suma {facts.grid} combinaciones, y cada combinación cuenta como
          un intento, igual que las ideas que se descartaron por el camino. Las
          combinaciones vecinas se parecen entre sí, así que no son mil intentos
          independientes, pero son muchos más que uno.
        </p>
        <p>
          Quedarse con la mejor de muchas variantes probadas sobre los mismos
          datos, y presentarla como si fuera la única, produce un{' '}
          <Term term={TERMS.SELECCION}>sesgo de selección</Term> (data
          snooping). Afinar los parámetros hasta que calcen con el ruido del
          pasado es <Term term={TERMS.SOBREAJUSTE}>sobreajuste</Term>{' '}
          (overfitting).
        </p>
        <p>
          Bailey, Borwein, López de Prado y Zhu calcularon cuántos intentos
          hacen falta para fabricar un ganador. Con {facts.longYears} años de
          datos, unas {facts.longTrials} variantes independientes, ninguna con
          ventaja real, bastan para esperar que la mejor muestre un Sharpe anual
          de {facts.sharpe} dentro de la muestra, aunque fuera de ella lo
          esperable sea 0. Con {facts.shortYears} años de datos alcanzan{' '}
          {facts.shortTrials}.
          <Cite source={SOURCES.BAILEY_2014} /> Un cálculo propio con la fórmula
          del mismo artículo da unas {facts.decadeTrials} para{' '}
          {facts.decadeYears} años de datos. Los autores muestran además que,
          cuando los precios tienen memoria, la variante sobreajustada tiende a
          perder fuera de la muestra, no solo a quedar en cero.
          <Cite source={SOURCES.BAILEY_2014} />
        </p>
        <p>
          El laboratorio repite el experimento con variantes independientes que
          ganan o pierden al azar cada mes. Elige la de mejor Sharpe en los años
          de datos que usted fije y la sigue dos años más. El último control es
          un anuncio: el Sharpe que alguien mostraría si su resultado hubiera
          salido de una búsqueda así.
        </p>
      </Prose>
      <OverfitLab />
      <Prose>
        <p>
          Bailey y López de Prado sostienen que el dato más importante que falta
          en los backtests publicados es el número de intentos. Su{' '}
          <Term term={TERMS.SHARPE_DEFLACTADO}>razón de Sharpe deflactada</Term>{' '}
          (deflated Sharpe ratio) estima la probabilidad de que el Sharpe real
          sea mayor que 0 después de descontar cuántas variantes se probaron y
          la forma de los rendimientos, es decir, su{' '}
          <Term term={TERMS.ASIMETRIA}>asimetría</Term> y su{' '}
          <Term term={TERMS.CURTOSIS}>curtosis</Term>. En su ejemplo, la mejor
          de {facts.dsrTrials} variantes mostró un Sharpe anual de{' '}
          {facts.dsrSharpe} con {facts.dsrObservations} rendimientos diarios,
          unos {facts.dsrYears} años, una asimetría de {facts.dsrSkew} y una
          curtosis de {facts.dsrKurtosis}. La razón deflactada dio{' '}
          {facts.dsrValue}, por debajo del {facts.confidence} de confianza que
          pedía la prueba. Con {facts.passingTrials} variantes habría dado{' '}
          {facts.passingValue} y habría pasado; con rendimientos normales, el
          límite habría quedado cerca de {facts.normalTrials} variantes. Los
          autores proponen planear las pruebas de antemano y dejar que la teoría
          financiera, y no la capacidad de cómputo, decida qué se prueba.
          <Cite source={SOURCES.BAILEY_DSR_2014} />
        </p>
        <p>
          Harvey y Liu llegan a lo mismo por otro camino. Un{' '}
          <Term term={TERMS.VALOR_P}>valor p</Term> (p-value) mide qué tan
          probable sería un resultado al menos igual de bueno si la estrategia
          no tuviera ninguna ventaja. Con {facts.smallTests} pruebas
          independientes, un valor p de {facts.smallP} se convierte en{' '}
          {facts.smallMultiple}: si ninguna tiene ventaja, esa es la
          probabilidad de que al menos una de las {facts.smallTests} pase por
          suerte. En su ejemplo, {facts.haircutYears} años de rendimientos
          mensuales con un Sharpe anual de {facts.haircutSharpe} dan un valor p
          de {facts.pSingle} si la estrategia fue la única que se probó. Si fue
          la mejor de {facts.haircutTests} pruebas independientes, el valor p
          corregido sube a {facts.pMultiple}, y el Sharpe, descontado por la
          búsqueda, queda en {facts.haircutValue}, menos de la mitad.
          <Cite source={SOURCES.HARVEY_LIU_2015} />
        </p>
        <p>
          El descuento no es parejo. Por debajo de un Sharpe anual de{' '}
          {facts.weak}, el recorte casi siempre pasa de {facts.weakCut}; por
          encima de {facts.strong}, no pasa de {facts.strongCut}. Por eso los
          autores critican la costumbre de cortar todos los Sharpe a la mitad:
          castiga poco a los mediocres y demasiado a los buenos.
          <Cite source={SOURCES.HARVEY_LIU_2015} /> En otro artículo, Harvey,
          Liu y Zhu proponen que una característica nueva que pretenda explicar
          el rendimiento de las acciones, lo que en finanzas se llama un factor,
          muestre un estadístico t mayor que {facts.newFactorT}. Ese número mide
          a cuántos errores estándar de cero queda el resultado. También
          concluyen que la mayoría de los hallazgos que se anuncian en economía
          financiera probablemente son falsos.
          <Cite source={SOURCES.HARVEY_LIU_ZHU_2016} />
        </p>
        <p>
          Años antes, Sullivan, Timmermann y White habían aplicado una
          corrección por la búsqueda al análisis técnico. Probaron{' '}
          {facts.stwRules} reglas sobre el promedio industrial Dow Jones de 1897
          a 1996, una ampliación de las {facts.stwBase} que había usado un
          estudio anterior. Dentro de la muestra, la mejor regla pasaba la
          prueba incluso con el valor p corregido por la búsqueda. Fuera de
          ella, una vez hecha esa corrección, su resultado ya no se distinguía
          de la suerte.
          <Cite source={SOURCES.STW_1999} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title={`La mejor de ${facts.stwRules} reglas, antes y después de contar la búsqueda`}
        caption={
          <>
            Mejor regla por rendimiento promedio, según la tabla III del
            artículo.
            <Cite source={SOURCES.STW_1999} /> El valor p corregido tiene en
            cuenta todas las reglas probadas. La lección de{' '}
            <Link href='/analisis-tecnico#evidencia'>análisis técnico</Link>{' '}
            resume el resto de esa evidencia.
          </>
        }
      >
        <CompareTable
          caption='Rendimiento y valores p de la mejor regla técnica, dentro y fuera de la muestra'
          rowHeader='Periodo y reglas'
          columns={STW_COLUMNS}
          rows={rules}
        />
      </FigureFrame>
    </LessonSection>
  )
}
