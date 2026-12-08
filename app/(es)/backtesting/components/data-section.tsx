import { DataDrill } from '@/app/(es)/backtesting/components/data-drill'
import {
  DATA_COLUMNS,
  DATA_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/backtesting/constants'
import { dataFacts } from '@/app/(es)/backtesting/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DataSection = () => {
  const facts = dataFacts()

  return (
    <LessonSection
      id='datos'
      title='Los datos pueden mentir antes de la primera orden'
    >
      <Prose>
        <p>
          Seis problemas de datos y de simulación se repiten en las pruebas:
          listas que solo traen a los sobrevivientes, precios ajustados usados
          como si fueran los que se cotizaron, cifras corregidas después de
          publicadas, indicadores que en la historia se ven mejor que en vivo,
          órdenes que se ejecutan con más facilidad que en el mercado y relojes
          desalineados.
        </p>
        <h3>Las listas de hoy no traen a los que desaparecieron</h3>
        <p>
          Una muestra que solo incluye lo que llegó hasta hoy tiene{' '}
          <Term term={TERMS.SUPERVIVENCIA}>sesgo de supervivencia</Term>{' '}
          (survivorship bias). En fondos de inversión, ese sesgo está medido.
          Elton, Gruber y Blake siguieron todos los fondos que existían a fines
          de 1976. Encontraron que los fondos desaparecían sobre todo por malos
          resultados, y que el rendimiento ajustado por riesgo de los
          sobrevivientes superaba al de la muestra completa en unos{' '}
          {facts.egbGap} puntos porcentuales al año.
          <Cite source={SOURCES.EGB_1995} /> Carhart, Carpenter, Lynch y Musto
          revisaron todos los fondos diversificados de acciones de Estados
          Unidos entre {facts.cclmFrom} y {facts.cclmTo}. El sesgo creció con el
          largo de la muestra: {facts.cclmOne} al año en muestras de un año,{' '}
          {facts.cclmFive} en las de cinco años y cerca de {facts.cclmLong} en
          las de más de 15 años. Los fondos que desaparecieron rindieron unos{' '}
          {facts.cclmGap} puntos menos al año que los que siguieron.
          <Cite source={SOURCES.CCLM_2002} />
        </p>
        <p>
          Con acciones pasa lo mismo. Shumway encontró que a la base de precios
          CRSP le faltaba el rendimiento correcto de la salida en la mayoría de
          las acciones que dejaron la bolsa por malas razones desde{' '}
          {facts.shumwayFrom}, y que esos rendimientos que faltaban eran
          grandes.
          <Cite source={SOURCES.SHUMWAY_1997} /> Es de esperar que una regla que
          compra acciones pequeñas, castigadas o muy volátiles se tope más con
          esas salidas.
        </p>
        <p>
          No todas las fuentes de precios guardan a las empresas que dejaron de
          cotizar. El código de yfinance, una biblioteca de Python que descarga
          precios de Yahoo, trata como «probablemente retirado de bolsa»
          (probably delisted) un símbolo cuya zona horaria no logra leer, señal
          de que esas descargas no están pensadas para empresas que ya no
          cotizan.
          <Cite source={SOURCES.YFINANCE_CODE} /> Massive, que antes se llamaba
          Polygon.io,
          <Cite source={SOURCES.MASSIVE_RENAME} /> conserva los símbolos
          retirados de bolsa marcados como inactivos y advierte que un mismo
          símbolo puede pasar a otra empresa.
          <Cite source={SOURCES.MASSIVE_DELISTED} /> Norgate Data incluye
          empresas retiradas de bolsa y miembros pasados de los índices en sus
          paquetes Platinum y Diamond, pero no en los más baratos.
          <Cite source={SOURCES.NORGATE} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Fuentes de precios y lo que traen de las empresas que ya no cotizan'
        caption={
          <>
            Datos al 7 de diciembre de 2026, de yfinance,
            <Cite source={SOURCES.YFINANCE} />
            <Cite source={SOURCES.YFINANCE_CODE} /> Alpha Vantage,
            <Cite source={SOURCES.ALPHA_VANTAGE_PLANS} />
            <Cite source={SOURCES.ALPHA_VANTAGE_DOCS} /> Tiingo,
            <Cite source={SOURCES.TIINGO} /> Massive,
            <Cite source={SOURCES.MASSIVE_PRICING} />
            <Cite source={SOURCES.MASSIVE_DELISTED} /> Norgate Data
            <Cite source={SOURCES.NORGATE} /> y la biblioteca de Kenneth French.
            <Cite source={SOURCES.FRENCH} /> Precios en dólares. La tabla
            compara condiciones; no recomienda ningún proveedor.
          </>
        }
      >
        <CompareTable
          caption='Fuentes de datos de precios: precio, empresas retiradas de bolsa y condiciones'
          rowHeader='Fuente'
          columns={DATA_COLUMNS}
          rows={DATA_ROWS}
        />
      </FigureFrame>
      <Prose>
        <h3>Un precio ajustado no es el precio que se cotizó</h3>
        <p>
          Cuando una empresa divide sus acciones (split) o paga un dividendo, el{' '}
          <Term term={TERMS.PRECIO_AJUSTADO}>precio ajustado</Term> (adjusted
          close) corrige hacia atrás toda la historia. Yahoo sigue el método de
          CRSP: en una división de {facts.splitRatio} por 1 multiplica los
          precios anteriores por {facts.splitFactor}, y en un dividendo los
          multiplica por 1 menos la fracción del cierre anterior que se pagó
          como dividendo. Un dividendo de {facts.dividend} sobre un cierre de{' '}
          {facts.close} da un factor de {facts.dividendFactor}.
          <Cite source={SOURCES.YAHOO_ADJUSTED} /> La serie ajustada mide bien
          el <Term term={TERMS.RENDIMIENTO_TOTAL}>rendimiento total</Term>, pero
          sus precios viejos no son los que vio el mercado.
        </p>
        <p>
          Por eso los rendimientos se calculan con la serie ajustada, y las
          condiciones en dólares (un stop a $40, un límite de compra, un filtro
          de acciones de más de $5) con los precios que existieron ese día.
          Además, la serie ajustada cambia con cada dividendo nuevo, así que una
          prueba que no guarda su copia de los datos no se puede repetir.
        </p>
        <h3>Las cifras corregidas no son las que se sabían ese día</h3>
        <p>
          Muchas cifras se corrigen después de publicadas. ALFRED, de la Reserva
          Federal de San Luis, guarda cada versión de los datos económicos tal
          como estaba disponible en cada fecha.
          <Cite source={SOURCES.ALFRED} /> Los datos contables también cambian.
          Compustat, una base de datos de estados financieros de empresas,
          vuelve a pasar sus archivos históricos a un formato estándar cada
          cierto tiempo. Lyle, Siano y Yohn mostraron que esos cambios mueven
          cifras como las ventas y las utilidades, que el resultado de
          estrategias conocidas depende de cuándo se descargaron los datos y que
          repetir con exactitud un estudio viejo es casi imposible.
          <Cite source={SOURCES.LYLE_2024} />
        </p>
        <p>
          La salida son los{' '}
          <Term term={TERMS.DATOS_DE_CADA_FECHA}>datos de cada fecha</Term>{' '}
          (point-in-time data), guardados tal como se conocían en su momento.
          Una prueba que decide con la cifra corregida tiene{' '}
          <Term term={TERMS.ANTICIPACION}>sesgo de anticipación</Term>{' '}
          (look-ahead bias): usa un dato que ese día todavía no existía.
        </p>
        <h3>La historia del gráfico se ve mejor que la vivida</h3>
        <p>
          TradingView llama <Term term={TERMS.REPINTADO}>repintado</Term>{' '}
          (repainting) a la diferencia entre lo que un indicador calcula sobre
          la historia y lo que calculó en tiempo real, y estima que más de{' '}
          {facts.repaint} de los indicadores existentes repintan de alguna
          forma. Entre las causas enumera los valores de la vela que todavía no
          cierra, los indicadores que dibujan hacia atrás y las revisiones de
          datos del proveedor.
          <Cite source={SOURCES.TV_REPAINT} />
        </p>
        <p>
          Los probadores también hacen supuestos. Según su manual, el de
          TradingView actúa sobre cada vela histórica cuando ya cerró, ejecuta
          las órdenes nuevas en la apertura siguiente y supone un camino del
          precio dentro de cada vela. El mismo manual advierte que las
          estrategias sobre gráficos como Heikin Ashi o Renko suelen dar
          resultados irreales.
          <Cite source={SOURCES.TV_STRATEGIES} /> MetaTrader 5 ofrece cinco
          modos de simulación, desde cada tick con los datos reales del bróker
          hasta solo los precios de apertura, y en su modo aleatorio puede
          simular retrasos de ejecución de hasta 18 segundos.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          Cada caso de la práctica describe una prueba inventada con un problema
          principal en sus datos o en la forma de ejecutar las órdenes.
        </p>
      </Prose>
      <DataDrill />
      <Callout tone='tico' title='Una misma prueba puede mezclar tres relojes'>
        <p>
          Costa Rica usa la hora UTC−6 todo el año, sin horario de verano.
          <Cite source={SOURCES.TIME_COSTA_RICA} /> Nueva York tuvo horario de
          verano, una hora adelantada, del 8 de marzo al 1 de noviembre de 2026.
          <Cite source={SOURCES.TIME_NEW_YORK} /> La sesión principal de la
          Bolsa de Nueva York va de 9:30 a. m. a 4:00 p. m., hora de Nueva York,
          <Cite source={SOURCES.NYSE_HOURS} /> así que en Costa Rica abrió a las
          7:30 a. m. y cerró a las 2:00 p. m. mientras rigió ese horario, y abre
          a las 8:30 a. m. y cierra a las 3:00 p. m. el resto del año. Binance
          fecha cada vela por su hora de apertura y, si no se le pide otra zona,
          usa UTC,
          <Cite source={SOURCES.BINANCE_KLINES} /> así que la vela diaria que
          dice lunes abre el domingo a las 6:00 p. m. en Costa Rica. Una prueba
          que mezcla acciones de Nueva York con bitcoin tiene que alinear esos
          relojes, y una que pasa resultados a colones necesita el{' '}
          <Term term={TERMS.TIPO_DE_CAMBIO}>tipo de cambio</Term> de cada fecha,
          no el de hoy.
        </p>
      </Callout>
    </LessonSection>
  )
}
