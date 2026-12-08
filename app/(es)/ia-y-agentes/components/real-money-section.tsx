import {
  ARENA_CHART_LABEL,
  ARENA_SEASON_ONE,
  ARENA_SERIES,
  EVIDENCE_COLUMNS,
  EVIDENCE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RealMoneySection = () => (
  <LessonSection id='dinero-real' title='Con plata real, la mayoría perdió'>
    <Prose>
      <p>
        Una prueba pública con plata real fue Alpha Arena, del laboratorio Nof1.
        En la primera temporada, de mediados de octubre al 3 de noviembre de
        2025, seis modelos recibieron US$10&nbsp;000 cada uno para operar{' '}
        <Term term={TERMS.CONTRATO_PERPETUO}>contratos perpetuos</Term> de
        criptomonedas en Hyperliquid, y cada modelo decidía sus propias
        operaciones.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} />
        <Cite source={SOURCES.ALPHA_ARENA_BLOG} /> El propio Nof1 la presentó
        como un primer paso pequeño, con muestras limitadas y un periodo corto,
        sin la intención de coronar al mejor modelo.
        <Cite source={SOURCES.ALPHA_ARENA_BLOG} />
      </p>
      <p>
        Dos cuentas terminaron arriba y cuatro perdieron entre cerca de 30% y
        63%. Las cifras por modelo cambian según la fuente y el momento del
        recuento, hasta en casi 13 puntos, y el sitio oficial no se pudo
        consultar directamente, así que el gráfico muestra dos recuentos
        secundarios.
        <Cite source={SOURCES.TRADERANK} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} /> Tres días después del
        arranque, el 20 de octubre, Claude Sonnet 4.5 iba más de 25% arriba, y
        GPT-5, que según Nof1 era cauteloso y casi no operaba, iba cerca de 29%
        abajo.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} /> Al cierre, según esos dos
        recuentos, Claude había perdido entre 29,9% y 42,0%.
        <Cite source={SOURCES.TRADERANK} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
    </Prose>
    <FigureFrame
      title='Primera temporada de Alpha Arena: resultado de cada cuenta'
      caption={
        <>
          Ganancia o pérdida, en porcentaje, de cada cuenta de US$10&nbsp;000 al
          cierre de la temporada. Una serie toma el tablero de Nof1 según
          TradeRank.ai, que no está afiliado a Nof1; la otra es el recuento
          propio de TradingAgentStack con los datos públicos de Hyperliquid.
          Ninguna es la cifra oficial.
          <Cite source={SOURCES.TRADERANK} />
          <Cite source={SOURCES.TRADINGAGENTSTACK} />
        </>
      }
    >
      <SeriesLegend series={ARENA_SERIES} />
      <BarsChart
        label={ARENA_CHART_LABEL}
        data={ARENA_SEASON_ONE}
        series={ARENA_SERIES}
        xKey='modelo'
        yFormat='signed-percent'
      />
    </FigureFrame>
    <Prose>
      <p>
        En la temporada 1.5, del 19 de noviembre al 3 de diciembre de 2025, ocho
        modelos operaron sobre todo contratos perpetuos de acciones de Estados
        Unidos, con cuatro cuentas de US$10&nbsp;000 por modelo.
        <Cite source={SOURCES.TRADINGAGENTSTACK} /> El sitio oficial, que solo
        se pudo leer en un extracto de buscador, da el primer lugar a un modelo
        anónimo, el «Mystery Model»: una ganancia de 12,11% en dos semanas,
        US$4&nbsp;844 sumando sus cuatro cuentas.
        <Cite source={SOURCES.ALPHA_ARENA_HOME} /> Según la prensa, una
        publicación en X lo identificó después como Grok 4.20.
        <Cite source={SOURCES.BRIEFS_GROK} /> Un recuento externo lo muestra
        como el único de los ocho modelos que terminó arriba. En esa temporada,
        solo 5 de 32 cuentas quedaron en positivo, y entre las dos temporadas
        perdieron plata 31 de 38 cuentas.
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
      <p>
        Seis u ocho modelos durante unas semanas, con apalancamiento y en un
        solo tipo de mercado, no alcanzan para saber cuál opera mejor. Sí
        mostraron que, con las mismas instrucciones, los modelos se comportaron
        muy distinto: unos casi no operaban y otros operaban seguido. Y la
        mayoría de las cuentas perdió.
        <Cite source={SOURCES.DECRYPT_ALPHA_ARENA} />
        <Cite source={SOURCES.TRADINGAGENTSTACK} />
      </p>
      <p>
        Los backtests de agentes que publican los investigadores se ven mucho
        mejor. TradingAgents es un sistema de varios agentes que imitan los
        puestos de una firma de trading. Probado por separado con tres acciones,
        del 1 de enero al 29 de marzo de 2024, ganó entre 23,21% y 26,62% en
        cada una, con razones de Sharpe de 5,60 a 8,21. Sus autores advierten
        que la más alta excede lo esperable, y la sección de experimentos no
        describe costos.
        <Cite source={SOURCES.TRADINGAGENTS} />
      </p>
      <p>
        Las evaluaciones independientes muestran otra cosa. FINSABER probó
        estrategias publicadas con modelos de lenguaje durante dos décadas y más
        de 100 acciones: sus ventajas se deterioraron mucho, y las estrategias
        resultaron demasiado cautas en las alzas y demasiado agresivas en las
        caídas.
        <Cite source={SOURCES.FINSABER} /> StockBench puso a 13 modelos a operar
        20 acciones grandes del 3 de marzo al 30 de junio de 2025, con
        US$100&nbsp;000 ficticios y sin costos: rindieron entre −2,8% y +2,5%,
        contra +0,4% de{' '}
        <Term term={TERMS.COMPRAR_Y_MANTENER}>comprar y mantener</Term>.
        <Cite source={SOURCES.STOCKBENCH} /> En cuatro meses, una diferencia de
        uno o dos puntos cabe en lo que la suerte y los costos pueden borrar.
      </p>
      <p>
        Entre las fuentes revisadas, el registro más largo con plata real es el
        de AIEQ, un <Term term={TERMS.ETF}>ETF</Term> lanzado en octubre de 2017
        que elige acciones con aprendizaje automático y análisis de texto. Al 30
        de noviembre de 2026, su{' '}
        <Term term={TERMS.VALOR_LIQUIDATIVO}>valor liquidativo</Term> había
        rendido 8,80% al año desde el inicio y 2,90% al año en los últimos cinco
        años, en dólares y después de su comisión de 0,75% anual. La página del
        emisor no lo compara con el S&amp;P 500.
        <Cite source={SOURCES.AIEQ} />
      </p>
      <p>
        Al 7 de diciembre de 2026, ninguna de las fuentes revisadas para esta
        lección muestra un agente con un modelo de lenguaje que le ganara a un
        índice pasivo después de costos, durante varios años y después de su
        fecha de corte.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Qué tan dura fue cada prueba'
      caption={
        <>
          Resumen de las pruebas citadas en esta sección. «Plata real» significa
          cuentas o un fondo con dinero de verdad; las demás son simulaciones
          con datos pasados.
          <Cite source={SOURCES.TRADINGAGENTS} />
          <Cite source={SOURCES.FINSABER} />
          <Cite source={SOURCES.STOCKBENCH} />
          <Cite source={SOURCES.ALPHA_ARENA_HOME} />
          <Cite source={SOURCES.TRADINGAGENTSTACK} />
          <Cite source={SOURCES.AIEQ} />
        </>
      }
    >
      <CompareTable
        caption='Pruebas de agentes con modelos de lenguaje y de un ETF que usa IA: periodo, si hubo plata real, si se cobraron costos y qué mostraron.'
        rowHeader='Prueba'
        columns={EVIDENCE_COLUMNS}
        rows={EVIDENCE_ROWS}
      />
    </FigureFrame>
  </LessonSection>
)
