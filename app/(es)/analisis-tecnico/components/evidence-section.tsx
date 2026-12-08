import { OverfitDemo } from '@/app/(es)/analisis-tecnico/components/overfit-demo'
import {
  SOURCES,
  TERMS,
  TREND_INDEX_COLUMNS,
} from '@/app/(es)/analisis-tecnico/constants'
import { trendIndexRows } from '@/app/(es)/analisis-tecnico/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EvidenceSection = () => (
  <LessonSection
    id='evidencia'
    title='Lo que queda al contar costos e intentos'
  >
    <Prose>
      <p>
        Las reglas técnicas se han puesto a prueba durante décadas. Brock,
        Lakonishok y LeBaron revisaron en 1992 reglas de medias móviles y de
        ruptura de rangos sobre el Dow Jones Industrial Average, con datos
        diarios de 1897 a 1986. Los días con señal de compra rindieron más, y
        con menos variación, que los días con señal de venta. En esa época el
        índice no se podía comprar a bajo costo, el estudio no descontó
        comisiones y las reglas se eligieron mirando hacia atrás.
        <Cite source={SOURCES.BROCK_1992} />
      </p>
      <p>
        Park e Irwin reunieron en 2007 los estudios modernos sobre el tema: de
        95, 56 encontraron resultados positivos, 20 negativos y 19 mixtos. Las
        ganancias aparecían sobre todo hasta comienzos de los años noventa, y
        los autores advirtieron que la mayoría de los estudios tenía fallas:
        reglas elegidas después de ver los datos y estimaciones débiles del
        riesgo y de los costos.
        <Cite source={SOURCES.PARK_IRWIN_2007} />
      </p>
      <p>
        El problema de fondo se conoce en inglés como data snooping. Quien
        prueba suficientes reglas sobre los mismos datos va a encontrar alguna
        que salió bien por casualidad. Bajgrowicz y Scaillet repitieron el
        ejercicio con el Dow Jones de 1897 a 2011 y corrigieron por la cantidad
        de reglas probadas. Un inversionista no habría podido identificar de
        antemano las reglas que iban a funcionar, y costos de transacción bajos
        bastaron para borrar incluso las ganancias dentro de la muestra.
        <Cite source={SOURCES.BAJGROWICZ_2012} />
      </p>
      <p>
        El simulador reproduce ese problema con series que no esconden ninguna
        ventaja. En cada serie busca la mejor combinación de medias en la
        primera mitad y la prueba en la segunda.
      </p>
    </Prose>
    <OverfitDemo />
    <Prose>
      <p>
        Mientras más combinaciones prueba, mejor se ve la elegida en la primera
        mitad. En la segunda, el promedio queda cerca de cero con cualquier
        número de combinaciones, porque la serie no tiene nada que encontrar. Un{' '}
        <Term term={TERMS.SOBREAJUSTE}>sobreajuste</Term> así es difícil de ver
        desde adentro: la regla elegida luce bien, y el problema aparece hasta
        que llegan datos nuevos.
      </p>
      <p>
        En Estados Unidos, la regla 4.41 de la Commodity Futures Trading
        Commission (CFTC) obliga a quien presenta resultados simulados de un
        asesor o de un fondo de futuros a advertir que tienen limitaciones, que
        no corresponden a operaciones reales, que suelen diseñarse con el
        beneficio de mirar hacia atrás y que nada garantiza resultados parecidos
        en una cuenta. Así decía el texto vigente al 6 de diciembre de 2026.
        <Cite source={SOURCES.CFTC_4_41} />
      </p>
      <p>
        Incluso lo que supera una revisión académica pierde fuerza. McLean y
        Pontiff estudiaron 97 predictores del rendimiento de acciones publicados
        en revistas académicas. El rendimiento promedio de sus carteras fue 26%
        menor fuera de la muestra original y 58% menor después de la
        publicación. Son carteras teóricas, antes de costos.
        <Cite source={SOURCES.MCLEAN_PONTIFF_2016} />
      </p>
      <p>
        El caso con evidencia más sólida se parece poco a una persona frente a
        un gráfico. Moskowitz, Ooi y Pedersen encontraron que en 58 contratos de
        futuros y a plazo, con datos de 1965 a 2009, el rendimiento de los doce
        meses anteriores ayudaba a anticipar el del mes siguiente en todos los
        contratos estudiados. Sus resultados son antes de comisiones.
        <Cite source={SOURCES.MOSKOWITZ_2012} /> Hurst, Ooi y Pedersen
        extendieron la idea a 67 mercados, de 1880 a 2016, y la estrategia dio
        resultados positivos en cada década después de estimar costos y
        comisiones. Es una simulación hecha por una gestora que vende la
        estrategia.
        <Cite source={SOURCES.HURST_2017} />
      </p>
      <p>
        Esas estrategias operan decenas de mercados a la vez, con reglas fijas y
        posiciones que se achican cuando la volatilidad sube. El SG Trend Index
        sigue a diez de los fondos de seguimiento de tendencia más grandes por
        activos administrados.
        <Cite source={SOURCES.SG_TREND_DESCRIPTION} /> Sus resultados de los
        últimos años fueron muy disparejos.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='SG Trend Index, resultado por periodo'
      caption={
        <>
          Cifras tomadas de reportes de prensa y de gestoras, porque la página
          del índice no se pudo consultar.
          <Cite source={SOURCES.SG_TREND_2022} />
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} />
          <Cite source={SOURCES.SG_TREND_2026} /> El resultado de 2023 no se
          pudo confirmar y no aparece. La moneda de las cifras y si descuentan
          todas las comisiones tampoco se pudieron confirmar.
        </>
      }
    >
      <CompareTable
        caption='Resultado del SG Trend Index por año, de 2022 al 27 de noviembre de 2026'
        rowHeader='Periodo'
        columns={TREND_INDEX_COLUMNS}
        rows={trendIndexRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        Después del récord de 2022, el índice ganó menos de 3% en cada uno de
        2024 y 2025, y en el primer semestre de 2025 llegó a perder 10,48%.
        <Cite source={SOURCES.SG_TREND_2025_H1} />
        <Cite source={SOURCES.SG_TREND_2025} /> Ese fue el camino de un índice
        que reparte su apuesta entre diez fondos y decenas de mercados. Una
        regla aplicada a un solo activo no tiene esa diversificación, y su
        camino puede ser bastante más accidentado.
      </p>
    </Prose>
    <Callout tone='cuidado' title='Operar todos los días casi nunca salió bien'>
      <p>
        Chague, De Losso y Giovannetti siguieron a todas las personas que
        empezaron a hacer day trading con futuros del índice bursátil de Brasil
        entre 2013 y 2015 y lo hicieron durante al menos 300 sesiones: 97%
        perdió plata.
        <Cite source={SOURCES.CHAGUE_2020} /> En Taiwán, entre 1992 y 2006,
        menos de 1% de los day traders logró ganancias sostenidas por encima del
        mercado después de comisiones.
        <Cite source={SOURCES.BARBER_2014} /> Los dos estudios muestran lo
        difícil que fue ganar operando con frecuencia, una vez pagados los
        costos.
      </p>
    </Callout>
    <Callout
      tone='tico'
      title='Antes de pagar un curso o un servicio de señales'
    >
      <p>
        El 22 de noviembre de 2018, la Superintendencia General de Valores
        (SUGEVAL) advirtió que las ofertas de inversión en FOREX que prometen
        ganancias extraordinarias quedan fuera de su supervisión, que algunas
        resultaron fraudulentas y que los mecanismos para recuperar la plata
        quedan fuera de los supervisores costarricenses y, a menudo, fuera del
        país.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> El 6 de julio de 2021
        advirtió sobre plataformas de educación que podrían estar captando
        ahorro del público sin regulación ni supervisión. Recomendó verificar en
        su sitio si una entidad está autorizada, buscar quejas, desconfiar de
        rendimientos altos prometidos y no ceder a la presión por invertir
        rápido.
        <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} />
      </p>
      <p>
        Las dos advertencias seguían publicadas al 6 de diciembre de 2026. Que
        una empresa no aparezca en la lista de alertas de SUGEVAL no prueba que
        esté autorizada.
      </p>
    </Callout>
  </LessonSection>
)
