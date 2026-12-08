import { LivePanel } from '@/app/(es)/bitcoin-y-cripto/components/live-panel'
import { SOURCES, TERMS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IntroSection = () => (
  <LessonSection id='que-es' title='Un registro que nadie controla'>
    <Prose>
      <p>
        Bitcoin es un registro de quién tiene cuántas monedas, copiado en miles
        de computadoras que no dependen de un banco ni de un gobierno. Las
        reglas las aplica el programa que todas esas computadoras ejecutan.
        Nadie puede crear monedas por fuera de esas reglas ni deshacer un pago
        ya confirmado.
      </p>
      <p>
        La red arrancó el 3 de enero de 2009 con su primer bloque,
        <Cite source={SOURCES.GENESIS} /> a partir de un diseño que alguien con
        el seudónimo Satoshi Nakamoto había publicado en 2008.
        <Cite source={SOURCES.WHITE_PAPER} /> Cada bitcoin se divide en cien
        millones de <Term term={TERMS.SATOSHI}>satoshis</Term>, así que se puede
        comprar una fracción con unos pocos miles de colones.
      </p>
      <p>
        La palabra nombra dos cosas. Bitcoin, la red, lleva en marcha desde
        2009. Bitcoin, el activo, tiene un precio que ha caído más de 65% cinco
        veces desde 2013. Esta lección explica primero el mecanismo y después el
        riesgo, con el mismo detalle.
      </p>
    </Prose>
    <LivePanel />
    <Callout tone='dato' title='De dónde salen estos datos'>
      <p>
        El precio viene de Coinbase
        <Cite source={SOURCES.COINBASE_SPOT} /> y el tipo de cambio, del
        Ministerio de Hacienda.
        <Cite source={SOURCES.HACIENDA_RATE} /> Las comisiones de la red vienen
        de mempool.space
        <Cite source={SOURCES.MEMPOOL_FEES} /> y la cantidad de bloques, de
        Blockchain.com.
        <Cite source={SOURCES.NETWORK_STATS} /> El sitio consulta esas fuentes
        cada vez que se publica y anota la hora de la consulta. Su navegador no
        envía nada a ninguna de ellas.
      </p>
    </Callout>
  </LessonSection>
)
