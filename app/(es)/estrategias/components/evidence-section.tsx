import {
  EVIDENCE_COLUMNS,
  EVIDENCE_ROWS,
  SOURCES,
} from '@/app/(es)/estrategias/constants'
import { evidenceFacts } from '@/app/(es)/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EvidenceSection = () => {
  const facts = evidenceFacts()

  return (
    <LessonSection
      id='evidencia'
      title='La mayoría de quienes operan a corto plazo pierde plata'
    >
      <Prose>
        <p>
          Los estudios con datos completos de cuentas reales permiten ver cómo
          les fue a quienes operan a corto plazo, sin depender de testimonios ni
          de capturas de pantalla. La tabla reúne tres países y la cifra que los
          reguladores europeos encontraron para los CFD.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Cómo les fue a quienes operan a corto plazo'
        caption={
          <>
            Fuentes: Barber y otros para Taiwán,
            <Cite source={SOURCES.BARBER_2014} /> Chague y otros para Brasil,
            <Cite source={SOURCES.CHAGUE_2020} /> SEBI para India
            <Cite source={SOURCES.SEBI_2026} /> y ESMA para la Unión Europea.
            <Cite source={SOURCES.ESMA_2018} /> Cada estudio mide un plazo, un
            producto y una definición de pérdida distintos, así que las cifras
            no se comparan una a una.
          </>
        }
      >
        <CompareTable
          caption='Resultados de quienes operan a corto plazo según estudios con datos completos de cuentas'
          rowHeader='Dónde'
          columns={EVIDENCE_COLUMNS}
          rows={EVIDENCE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Con la práctica, la proporción no mejoró. En Brasil, entre quienes
          siguieron por lo menos 300 sesiones no hubo señales de aprendizaje, y
          solo 0,4% ganó más que el salario de un cajero de banco.
          <Cite source={SOURCES.CHAGUE_2020} /> En India, entre{' '}
          {facts.repeatLow} y {facts.repeatHigh} de quienes habían perdido en
          cada uno de los dos años anteriores volvió a perder. La proporción de
          perdedores subió de cerca de 91% entre quienes operaban su primer año
          a más de 95% entre quienes llevaban cuatro años seguidos o más.
          <Cite source={SOURCES.SEBI_2026} />
        </p>
        <p>
          Una minoría sí gana. En Taiwán, los 500 day traders con mejores
          resultados de cada año ganaron al año siguiente un promedio de{' '}
          {facts.topDaily} por día después de comisiones. Quienes ganaron de
          forma confiable fueron menos del 1% del total.
          <Cite source={SOURCES.BARBER_2014} /> El testimonio de alguien que
          gana puede ser cierto y aun así no decir nada de la probabilidad de
          estar en ese grupo.
        </p>
        <p>
          Los CFD y el forex al por menor se operan con apalancamiento. Desde
          2018, los reguladores europeos obligan a los proveedores de CFD a
          mostrar qué porcentaje de sus cuentas minoristas pierde plata.
          <Cite source={SOURCES.ESMA_2018} /> Al 6 de diciembre de 2026, ese
          aviso decía {facts.ig} en el sitio de IG para el Reino Unido,
          <Cite source={SOURCES.IG_CHARGES} /> {facts.cmc} en el de CMC Markets
          <Cite source={SOURCES.CMC_WARNING} /> y {facts.saxo} en el de Saxo,
          <Cite source={SOURCES.SAXO_WARNING} /> y {facts.xtb} en el sitio de
          XTB para el Reino Unido.
          <Cite source={SOURCES.XTB_WARNING} /> Ese porcentaje mide cuentas que
          perdieron plata y no dice nada de la probabilidad de acertar una
          operación.
        </p>
        <p>
          Cuando ESMA impuso esas reglas, los análisis de los reguladores
          nacionales encontraban que entre 74% y 89% de las cuentas minoristas
          de CFD solía perder plata. Las medidas limitaron el apalancamiento,
          desde 30 a 1 para las divisas principales hasta 2 a 1 para las
          criptomonedas, obligaron a cerrar posiciones cuando la cuenta cae a la
          mitad del margen exigido y prohibieron que un cliente pierda más de lo
          que tiene en la cuenta.
          <Cite source={SOURCES.ESMA_2018} /> Tres de los cuatro avisos de
          diciembre de 2026 quedan por debajo de aquel rango, y en los cuatro la
          mayoría de las cuentas pierde. Esas protecciones son para clientes
          minoristas en Europa. Quien abre una cuenta desde Costa Rica tiene que
          revisar con qué entidad del grupo la abre y qué regulador la
          supervisa, porque las condiciones pueden ser otras.
        </p>
        <p>
          En España, la CNMV encontró que entre enero de 2015 y setiembre de
          2016 el {facts.cnmvShare} de los clientes de CFD perdió plata. Entre
          todos perdieron {facts.cnmvLosses} millones de euros, y{' '}
          {facts.cnmvCosts} millones de esa cifra fueron comisiones y otros
          costos.
          <Cite source={SOURCES.CNMV_2017} /> El {facts.cnmvCostShare} de la
          pérdida fue el costo de operar.
        </p>
      </Prose>
      <Callout tone='tico' title='Lo que SUGEVAL supervisa y lo que no'>
        <p>
          Al 6 de diciembre de 2026 seguía publicada la advertencia de la
          Superintendencia General de Valores (SUGEVAL) de 2018 sobre el forex:
          las ofertas de inversión en divisas quedan fuera de su supervisión,
          algunas resultaron fraudulentas, y los mecanismos para recuperar la
          plata quedan fuera de los supervisores costarricenses y, muchas veces,
          fuera del país.
          <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> En 2021 advirtió sobre
          plataformas de educación que podrían estar captando el ahorro del
          público sin regulación ni supervisión.
          <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} />
        </p>
        <p>
          Su página de alertas al inversionista lista entidades que dicen operar
          en Costa Rica o desde aquí sin estar inscritas en el Registro Nacional
          de Valores e Intermediarios. SUGEVAL no las supervisa, y el 6 de
          diciembre de 2026 la lista incluía varias que se presentan como
          academias de trading.
          <Cite source={SOURCES.SUGEVAL_ALERTAS} /> Aparecer en la lista
          significa no estar inscrita, no un fraude comprobado, y no aparecer
          tampoco prueba que una entidad esté autorizada. Antes de pagar un
          curso o de depositar en una plataforma, búsquela en el Registro y en
          esa lista.
        </p>
      </Callout>
    </LessonSection>
  )
}
