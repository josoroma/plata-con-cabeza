import Link from 'next/link'

import { TrackRecordLab } from '@/app/(es)/backtesting/components/track-record-lab'
import {
  SOURCES,
  TERMS,
  TOOL_COLUMNS,
  TOOL_ROWS,
} from '@/app/(es)/backtesting/constants'
import { historyFacts } from '@/app/(es)/backtesting/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HistorySection = () => {
  const facts = historyFacts()

  return (
    <LessonSection id='historial' title='Creerle a un Sharpe toma años'>
      <Prose>
        <p>
          Harvey y Liu recuerdan que el estadístico t de una estrategia es su
          Sharpe por periodo multiplicado por la raíz cuadrada del número de
          datos. Para que un resultado se distinga de la suerte hace falta un
          Sharpe alto o muchos datos.
          <Cite source={SOURCES.HARVEY_LIU_2015} />
        </p>
        <p>
          La misma idea está detrás del{' '}
          <Term term={TERMS.HISTORIAL_MINIMO}>historial mínimo</Term> (minimum
          track record length) de Bailey y López de Prado: cuántos datos hacen
          falta para poder decir, con la confianza elegida, que el Sharpe real
          supera a uno de referencia, tomando en cuenta la asimetría y la
          curtosis de los rendimientos. En sus ejemplos, un Sharpe anual de{' '}
          {facts.sharpe} que se quiere distinguir de uno de {facts.threshold}{' '}
          con {facts.confidence} de confianza necesita {facts.daily} años de
          datos diarios, {facts.weekly} de datos semanales y {facts.monthly} de
          datos mensuales si los rendimientos son normales. Con rendimientos
          mensuales que tienen la forma de un índice de fondos de cobertura, con
          una asimetría de {facts.hedgeSkew} y una curtosis de{' '}
          {facts.hedgeKurtosis}, necesita {facts.hedge} años.
          <Cite source={SOURCES.BAILEY_MINTRL_2012} />
        </p>
        <p>
          Según un cálculo propio con la misma fórmula y datos diarios normales,
          un Sharpe anual de {facts.modest} necesita unos {facts.modestYears}{' '}
          años para distinguirse de 0 con {facts.confidence} de confianza, y uno
          de {facts.good}, unos {facts.goodYears} años. En el mismo artículo,
          entre enero de 2000 y mayo de 2011, solo {facts.hedgeIndices} índices
          de estilos de fondos de cobertura mostraron un Sharpe mayor que{' '}
          {facts.hedgeIndicesSharpe} con esa confianza.
          <Cite source={SOURCES.BAILEY_MINTRL_2012} />
        </p>
        <p>
          El laboratorio calcula el historial mínimo para descartar que el
          Sharpe real sea 0. Pruebe una asimetría negativa y una curtosis alta,
          la forma de las estrategias que ganan poco muy seguido y pierden mucho
          de vez en cuando, y vea cuánto crece el historial con datos mensuales.
        </p>
      </Prose>
      <TrackRecordLab />
      <Prose>
        <p>
          La última prueba es{' '}
          <Term term={TERMS.OPERAR_EN_PAPEL}>operar en papel</Term> (paper
          trading) con el mismo código, durante un número de operaciones fijado
          de antemano. Ahí se juzga el proceso y no la ganancia: si las órdenes
          se ejecutaron como suponía la prueba, cuánto deslizamiento hubo y si
          la regla se siguió al pie de la letra. Ni siquiera el mismo código
          borra todas las diferencias. NautilusTrader, una plataforma que corre
          el mismo código en prueba y en vivo, advierte que operar en vivo
          agrega diferencias que vienen del mercado donde se opera, de la
          conexión, de los tiempos y del almacenamiento de datos.
          <Cite source={SOURCES.NAUTILUS} /> En QuantConnect, el plan gratuito
          no incluye operar en papel; al 7 de diciembre de 2026 hacía falta el
          plan Researcher, de {facts.researcherMonth} al mes o{' '}
          {facts.researcherYear} al año.
          <Cite source={SOURCES.QC_PRICING} /> El{' '}
          <Link href='/simulador'>simulador</Link> del curso permite practicar
          órdenes y bitácora sin costo.
        </p>
        <p>
          La tabla reúne algunas herramientas para probar estrategias y lo que
          hay que revisar en cada una.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Herramientas para probar estrategias, al 7 de diciembre de 2026'
        caption={
          <>
            Datos de cada proyecto: QuantConnect
            <Cite source={SOURCES.QC_PRICING} /> y LEAN,
            <Cite source={SOURCES.LEAN} /> backtesting.py,
            <Cite source={SOURCES.BACKTESTING_PY} /> vectorbt
            <Cite source={SOURCES.VECTORBT} /> y VectorBT PRO,
            <Cite source={SOURCES.VECTORBT_PRO} /> Zipline-reloaded,
            <Cite source={SOURCES.ZIPLINE} /> NautilusTrader,
            <Cite source={SOURCES.NAUTILUS} /> Backtrader,
            <Cite source={SOURCES.BACKTRADER} /> TradingView
            <Cite source={SOURCES.TV_PRICING} />
            <Cite source={SOURCES.TV_STRATEGIES} /> y MetaTrader 5.
            <Cite source={SOURCES.MT5_TESTER} /> Precios en dólares. La tabla
            describe; no recomienda ninguna herramienta.
          </>
        }
      >
        <CompareTable
          caption='Herramientas para probar estrategias: qué son, licencia o precio, última versión y qué revisar'
          rowHeader='Herramienta'
          columns={TOOL_COLUMNS}
          rows={TOOL_ROWS}
        />
      </FigureFrame>
      <Callout
        tone='cuidado'
        title='Una curva perfecta no dice cuántas se descartaron'
      >
        <p>
          Quien usa una curva de ganancias para vender un curso, un bot o un
          grupo de señales puede escoger la que mejor se ve, y las variantes
          descartadas no salen en el anuncio. Bailey y sus coautores comparan no
          informar el número de intentos con una forma de fraude.
          <Cite source={SOURCES.BAILEY_2014} /> Antes de creerle a una curva,
          pregunte cuántas variantes se probaron, si incluye los costos y las
          empresas que desaparecieron, si hubo un tramo fuera de muestra que
          nadie tocó y cuántos años y operaciones tiene. En Estados Unidos, la
          regla 4.41 de la Commodity Futures Trading Commission (CFTC), vigente
          al 6 de diciembre de 2026, obliga a quien muestra resultados simulados
          de un asesor o de un fondo de futuros a advertir que no corresponden a
          operaciones reales y que suelen diseñarse mirando hacia atrás.
          <Cite source={SOURCES.CFTC_4_41} /> Con datos diarios, un Sharpe anual
          de {facts.good} necesita unos {facts.goodYears} años para distinguirse
          de la suerte, así que un mes de capturas de pantalla no prueba casi
          nada. La lección de{' '}
          <Link href='/estrategias#pruebas'>estrategias</Link> repasa las
          trampas básicas de una prueba.
        </p>
      </Callout>
    </LessonSection>
  )
}
