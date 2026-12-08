import Link from 'next/link'

import { StrategyLab } from '@/app/(es)/estrategias/components/strategy-lab'
import { SOURCES, TERMS } from '@/app/(es)/estrategias/constants'
import { strategyFacts } from '@/app/(es)/estrategias/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const FamiliesSection = () => {
  const facts = strategyFacts()

  return (
    <LessonSection
      id='familias'
      title='Cada regla tiene un mercado donde funciona y otro donde pierde'
    >
      <Prose>
        <p>
          Las familias de estrategias más conocidas hacen una de dos apuestas.
          La primera es que un movimiento continúa. El{' '}
          <Term term={TERMS.SEGUIR_TENDENCIA}>seguimiento de tendencia</Term>{' '}
          compra lo que ya viene subiendo y se queda mientras siga. La{' '}
          <Term term={TERMS.RUPTURA}>ruptura</Term> compra cuando el precio
          cierra por encima de un techo que venía respetando. La compra en un{' '}
          <Term term={TERMS.RETROCESO}>retroceso</Term>, como la del ejemplo
          anterior, espera una pausa dentro de la subida para entrar más barato.
        </p>
        <p>
          La segunda apuesta es la contraria: que el movimiento se devuelve. La{' '}
          <Term term={TERMS.REVERSION}>reversión a la media</Term> compra un
          precio que se alejó hacia abajo de su promedio, con la idea de que
          regrese a él.
        </p>
        <p>
          Cada apuesta necesita un tipo de mercado. Las de continuación ganan
          cuando el precio se desplaza lejos y por un buen rato, y pierden en un
          rango, donde cada ruptura se devuelve y deja una{' '}
          <Term term={TERMS.SENAL_FALSA}>señal falsa</Term>. La reversión a la
          media gana en un rango y pierde cuando empieza una tendencia, porque
          compra cada caída de un precio que sigue cayendo.
        </p>
        <p>
          El laboratorio aplica tres reglas sencillas a tres series de ejemplo,
          una por tipo de mercado. Empieza con la ruptura en una tendencia.
          Cambie el mercado a rango, y después pruebe las otras reglas.
        </p>
      </Prose>
      <StrategyLab />
      <Prose>
        <p>
          Ninguna de las tres reglas gana en los tres mercados. Cuando la regla
          de seguir la tendencia operó en el rango, {facts.trendInRange}. Con la
          reversión a la media, en el rango {facts.reversionInRange}, y en la
          serie con tendencia {facts.reversionInTrend}. El porcentaje de
          aciertos de una regla describe el mercado en que se midió tanto como
          describe a la regla.
        </p>
        <p>
          En la práctica, el tipo de mercado se ve con claridad hasta después.
          Las primeras sesiones de la serie con tendencia parecían un rango, y
          en la serie de rango cada subida pudo haber sido el comienzo de una
          tendencia. Una regla que cambia según el mercado necesita otra regla
          para reconocerlo, y esa también se equivoca.
        </p>
        <p>
          Los estudios de largo plazo llegan a conclusiones distintas según lo
          que miden. Hurst, Ooi y Pedersen simularon el seguimiento de tendencia
          en 67 mercados entre 1880 y 2016, y encontraron resultados positivos
          en cada década aun después de estimar los costos. Es una simulación de
          una gestora que vende la estrategia, y reparte el riesgo entre decenas
          de mercados a la vez.
          <Cite source={SOURCES.HURST_2017} /> Con reglas aplicadas a un solo
          índice, el Dow Jones de 1897 a 2011, Bajgrowicz y Scaillet concluyeron
          que nadie habría podido escoger de antemano las reglas que iban a
          funcionar, y que costos de transacción bajos bastaban para borrar sus
          ganancias.
          <Cite source={SOURCES.BAJGROWICZ_2012} /> Del lado de la reversión,
          Avramov, Chordia y Goyal encontraron que las reversiones de corto
          plazo en acciones de Estados Unidos se concentran en acciones poco
          líquidas, y que las ganancias de apostar a ellas son menores que los
          costos probables de operarlas.
          <Cite source={SOURCES.AVRAMOV_2006} /> La lección de{' '}
          <Link href='/analisis-tecnico'>análisis técnico</Link> revisa esa
          evidencia con más detalle.
        </p>
      </Prose>
    </LessonSection>
  )
}
