import Link from 'next/link'

import { EdgeCostLab } from '@/app/(es)/ia-y-agentes/components/edge-cost-lab'
import {
  SHARPE_BY_PERIOD,
  SHARPE_CHART_LABEL,
  SHARPE_SERIES,
  SOURCES,
  TERMS,
} from '@/app/(es)/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EvidenceSection = () => (
  <LessonSection
    id='evidencia'
    title='Señales reales, pero débiles y caras de operar'
  >
    <Prose>
      <p>
        La inteligencia artificial llegó a los mercados por dos caminos. El{' '}
        <Term term={TERMS.APRENDIZAJE_AUTOMATICO}>aprendizaje automático</Term>{' '}
        (machine learning) busca patrones en números: precios, tamaños de
        empresa, rendimientos pasados. Los{' '}
        <Term term={TERMS.MODELO_DE_LENGUAJE}>modelos de lenguaje</Term> (LLM),
        como los que hay detrás de ChatGPT o Claude, leen texto: noticias,
        reportes y transcripciones. Por los dos caminos aparecieron señales
        reales, pero pequeñas.
      </p>
      <p>
        El estudio grande más conocido del primer camino es el de Gu, Kelly y
        Xiu, publicado en 2020. Con casi 30&nbsp;000 acciones de Estados Unidos
        entre 1957 y 2016, probaron redes neuronales y árboles de decisión, y
        los midieron <Term term={TERMS.FUERA_DE_MUESTRA}>fuera de muestra</Term>{' '}
        de 1987 a 2016. La mejor red explicó 0,40% de la variación mensual del
        rendimiento de cada acción. Una ventaja tan pequeña solo pesaba en
        carteras de miles de acciones, unas compradas y otras vendidas en corto,
        con una <Term term={TERMS.ROTACION}>rotación</Term> de 110% a 130% al
        mes y rendimientos medidos antes de costos.
        <Cite source={SOURCES.GKX_2020} /> Con diez acciones en una cuenta, ese
        promedio no se puede armar, y lo que queda es sobre todo ruido.
      </p>
      <p>
        Kelly, Malamud y Zhou sostuvieron en 2023 que los modelos con más
        parámetros que observaciones predicen los rendimientos mejor que los
        modelos simples.
        <Cite source={SOURCES.KELLY_MALAMUD_ZHOU} /> Nagel respondió en agosto
        de 2025, en un documento de trabajo todavía sin revisión de pares, que
        con tan pocos datos de entrenamiento ese modelo termina promediando los
        rendimientos recientes: arma una estrategia de{' '}
        <Link href='/tendencia-y-momentum'>momentum</Link> con la exposición
        ajustada a la volatilidad, que funcionó en esos años. Con datos
        simulados en los que los rendimientos tienden a revertirse, el método
        arma igual una estrategia de momentum, y le va mal.
        <Cite source={SOURCES.NAGEL_2025} /> Un modelo complejo puede ganar en
        una prueba solo por redescubrir una estrategia conocida.
      </p>
      <p>
        Del lado del texto, Lopez-Lira y Tang armaron una prueba cuidadosa. Le
        dieron a GPT-4 titulares sobre 4&nbsp;123 acciones de Estados Unidos, de
        octubre de 2021 a mayo de 2024: 159&nbsp;137 observaciones, todas
        posteriores a la <Term term={TERMS.FECHA_DE_CORTE}>fecha de corte</Term>{' '}
        del modelo. Una estrategia que cada día compraba las acciones con
        noticias buenas y vendía en corto las de noticias malas ganó en promedio
        34 <Term term={TERMS.PUNTO_BASICO}>puntos básicos</Term> (pb) diarios
        antes de costos.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
      <p>
        La estrategia cambiaba cerca de 190% de la cartera cada día, así que
        pagaba el costo de una ida y vuelta casi dos veces por día. Con 5 pb por
        ida y vuelta, el acumulado seguía arriba de 300%; con 10 pb, arriba de
        100%; con 20 pb, perdía plata. Los autores escriben que solo
        participantes de costo muy bajo, como los creadores de mercado, podrían
        aprovecharla.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
    </Prose>
    <EdgeCostLab />
    <Prose>
      <p>
        La ventaja, además, se achicó con los años. La{' '}
        <Term term={TERMS.RAZON_DE_SHARPE}>razón de Sharpe</Term> de la
        estrategia, que mide cuánto rindió por cada unidad de vaivén, bajó de
        6,54 en el último trimestre de 2021 a 1,22 entre enero y mayo de 2024.
        Los autores lo leen como un indicio de que el uso de estos modelos está
        volviendo más eficientes los precios.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
    </Prose>
    <FigureFrame
      title='La ventaja de leer titulares se achicó cada año'
      caption={
        <>
          Razón de Sharpe anualizada de la estrategia larga y corta con
          titulares de GPT-4, por periodo, según Lopez-Lira y Tang. El último
          tramo cubre solo cinco meses.
          <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
        </>
      }
    >
      <BarsChart
        label={SHARPE_CHART_LABEL}
        data={SHARPE_BY_PERIOD}
        series={SHARPE_SERIES}
        xKey='periodo'
        yFormat='decimal'
      />
    </FigureFrame>
    <Prose>
      <p>
        La lección{' '}
        <Link href='/backtesting'>Probar una estrategia sin engañarse</Link>{' '}
        explica cómo cobrarle los costos a una prueba. Con una ventaja de pocos
        puntos básicos por día, el resultado depende de cuánto pague por operar
        quien la usa.
      </p>
    </Prose>
  </LessonSection>
)
