import Link from 'next/link'

import { MetricsLab } from '@/app/(es)/backtesting/components/metrics-lab'
import {
  METRIC_COLUMNS,
  METRIC_ROWS,
  PERSISTENCE_SERIES,
  SOURCES,
  TERMS,
} from '@/app/(es)/backtesting/constants'
import { metricsFacts, persistenceView } from '@/app/(es)/backtesting/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MetricsSection = () => {
  const facts = metricsFacts()
  const persistence = persistenceView()

  return (
    <LessonSection
      id='metricas'
      title='El número más vistoso de una prueba es el que menos se repite'
    >
      <Prose>
        <p>
          Una prueba retrospectiva (<Term term={TERMS.BACKTEST}>backtest</Term>)
          corre una regla sobre precios pasados y termina en un informe lleno de
          números. El de MetaTrader 5, por ejemplo, define el factor de
          beneficio, el pago esperado por operación, la caída máxima, el
          porcentaje de operaciones ganadoras y la razón de Sharpe, entre otros.
          <Cite source={SOURCES.MT5_REPORT} />
        </p>
        <p>
          La <Term term={TERMS.SHARPE}>razón de Sharpe</Term> (Sharpe ratio)
          divide el rendimiento promedio por encima de una referencia, muchas
          veces lo que paga el efectivo, entre la desviación estándar de ese
          rendimiento. En el ejemplo de William Sharpe, un rendimiento anual
          promedio de {facts.excess} por encima de la referencia, con una
          desviación de {facts.deviation}, da una razón de {facts.ratio}. El
          mismo artículo advierte que pasarla a un año supone rendimientos que
          no dependen unos de otros, y pone en duda que un Sharpe histórico sin
          ajustar sirva para predecir.
          <Cite source={SOURCES.SHARPE_1994} />
        </p>
        <p>
          Junto al Sharpe suelen aparecer la{' '}
          <Term term={TERMS.CAGR}>tasa de crecimiento anual compuesta</Term>, la{' '}
          <Term term={TERMS.VOLATILIDAD}>volatilidad</Term>, la{' '}
          <Term term={TERMS.SORTINO}>razón de Sortino</Term>, la{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>caída máxima</Term> (drawdown), el{' '}
          <Term term={TERMS.FACTOR_DE_BENEFICIO}>factor de beneficio</Term>{' '}
          (profit factor) y la{' '}
          <Term term={TERMS.ESPERANZA}>esperanza matemática</Term> por
          operación, que ya apareció en la lección de{' '}
          <Link href='/estrategias#esperanza'>estrategias</Link>. Cada una
          resume algo cierto de la prueba y deja algo por fuera.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Qué mide cada número de un informe y qué puede esconder'
        caption={
          <>
            Definiciones del informe de MetaTrader 5
            <Cite source={SOURCES.MT5_REPORT} /> y del artículo de Sharpe.
            <Cite source={SOURCES.SHARPE_1994} /> La tasa de crecimiento
            compuesta y la razón de Sortino siguen su definición usual.
          </>
        }
      >
        <CompareTable
          caption='Medidas de un informe de prueba: cómo se calculan y qué pueden esconder'
          rowHeader='Medida'
          columns={METRIC_COLUMNS}
          rows={METRIC_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Todos esos números salen de una sola muestra de operaciones. El
          laboratorio fija una ventaja real por operación y saca muestras
          distintas de la misma regla. Pruebe «Otra muestra» varias veces: la
          ventaja no cambia, pero el Sharpe medido salta de una muestra a otra,
          y con 100 operaciones a veces sale negativo aunque la regla gane en
          promedio.
        </p>
      </Prose>
      <MetricsLab />
      <Prose>
        <p>
          Investigadores de Quantopian midieron cuánto se repiten esos números
          con algoritmos reales. Partieron de {facts.submitted} algoritmos de su
          plataforma. Después de quitar, entre otros, los que operaban una sola
          acción, los que sumaban menos de 500 días de prueba, los casi
          idénticos a otro y algunos casos extremos, quedaron {facts.kept}{' '}
          algoritmos de acciones de Estados Unidos. Se escribieron entre enero y
          junio de 2015, se probaron sobre los años 2010 a 2015 con costos y
          deslizamiento simulados, y cada uno tenía por lo menos seis meses de
          resultados posteriores,{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>fuera de la muestra</Term> (out of
          sample).
          <Cite source={SOURCES.WIECKI_2016} />
        </p>
        <p>
          Para cada medida, el estudio comparó el valor del backtest con el que
          tuvo el mismo algoritmo después. El gráfico muestra qué parte de las
          diferencias entre algoritmos fuera de la muestra se podía anticipar
          con el backtest, lo que en estadística se llama R².
        </p>
      </Prose>
      <FigureFrame
        kind='Gráfico'
        title='Lo que el backtest anticipó de cada medida'
        caption={
          <>
            Parte de la variación fuera de la muestra que explicó el valor del
            backtest (R²), en {facts.kept} algoritmos de Quantopian.
            <Cite source={SOURCES.WIECKI_2016} />
          </>
        }
      >
        <BarsChart
          label={persistence.label}
          data={persistence.data}
          series={PERSISTENCE_SERIES}
          xKey='label'
          yFormat='percent'
        />
      </FigureFrame>
      <Prose>
        <p>
          La volatilidad del backtest explicó {facts.volatility} de las
          diferencias de volatilidad que hubo después, y la caída máxima,{' '}
          {facts.drawdown}. El Sharpe explicó {facts.sharpe}. El rendimiento
          anual explicó {facts.returns}, y en sentido contrario: un rendimiento
          más alto en el backtest tendió, apenas, a venir seguido de uno más
          bajo. El estudio también sumó los días de historia que simularon todas
          las pruebas que cada autor corrió mientras desarrollaba su algoritmo.
          Cuanto más alta esa suma, más bajó el Sharpe de después con respecto
          al del backtest, un efecto débil, pero significativo.
          <Cite source={SOURCES.WIECKI_2016} /> En ese grupo, el backtest sirvió
          más para anticipar qué tan movido sería el camino que para anticipar
          la ganancia.
        </p>
      </Prose>
    </LessonSection>
  )
}
