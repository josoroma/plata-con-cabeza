import { InjectionDemo } from '@/app/(es)/ia-y-agentes/components/injection-demo'
import {
  ATTACK_CHART_LABEL,
  ATTACK_RATES,
  ATTACK_SERIES,
  SOURCES,
  TERMS,
} from '@/app/(es)/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InjectionSection = () => (
  <LessonSection id='inyeccion' title='Un titular también puede dar órdenes'>
    <Prose>
      <p>
        Un agente que lee noticias lee también lo que alguien escondió en ellas.
        La <Term term={TERMS.INYECCION}>inyección de instrucciones</Term>{' '}
        (prompt injection) mete órdenes para el modelo dentro del contenido que
        procesa: una página, un correo, un comentario o un titular. La
        documentación de Claude Code la define como el intento de un atacante de
        cambiar o manipular las instrucciones de un asistente de IA insertando
        texto malicioso.
        <Cite source={SOURCES.CC_SECURITY} />
        <Cite source={SOURCES.ANTHROPIC_INJECTION} />
      </p>
      <p>
        Simon Willison llama <Term term={TERMS.TRIADA_LETAL}>tríada letal</Term>{' '}
        a juntar tres cosas en un mismo agente: acceso a datos privados,
        exposición a contenido no confiable y capacidad de comunicarse hacia
        afuera. Con las tres juntas, una instrucción escondida puede mandar los
        datos a un atacante. En su opinión, nadie sabe todavía impedirlo en
        todos los casos, y lo único seguro es no juntarlas.
        <Cite source={SOURCES.WILLISON_TRIFECTA} /> En trading, la tercera pieza
        incluye la herramienta de órdenes: una instrucción escondida podría
        vender, además de filtrar datos.
      </p>
      <p>
        Anthropic midió en noviembre de 2025 cuántas veces un atacante
        adaptativo, con 100 intentos por entorno, lograba que un agente que
        navega la web siguiera instrucciones escondidas. Con el modelo solo, los
        ataques tuvieron éxito entre 8,0% y 13,8% de las veces, según el modelo;
        con sus salvaguardas mejoradas, entre 1,4% y 2,4%. La empresa escribe
        que el problema está lejos de resolverse y que aun cerca de 1% es un
        riesgo considerable.
        <Cite source={SOURCES.ANTHROPIC_INJECTION} />
      </p>
    </Prose>
    <FigureFrame
      title='Los ataques bajaron, pero no a cero'
      caption={
        <>
          Tasa de ataques exitosos en tareas de navegación web, con un atacante
          adaptativo de 100 intentos por entorno. Medición de Anthropic
          publicada el 24 de noviembre de 2025, con modelos de esa fecha.
          <Cite source={SOURCES.ANTHROPIC_INJECTION} />
        </>
      }
    >
      <SeriesLegend series={ATTACK_SERIES} />
      <BarsChart
        label={ATTACK_CHART_LABEL}
        data={ATTACK_RATES}
        series={ATTACK_SERIES}
        xKey='modelo'
        yFormat='percent'
      />
    </FigureFrame>
    <Prose>
      <p>
        La documentación de la herramienta de navegador de Anthropic advierte
        que Claude a veces sigue instrucciones de una página que contradicen las
        del usuario, y pide que una persona confirme las acciones con
        consecuencias, como compras o cambios en una cuenta.
        <Cite source={SOURCES.BROWSER_USE} /> Los servidores de datos de solo
        lectura también traen texto de terceros: el README de uno de los
        servidores de la tabla anterior trae instrucciones dirigidas a los
        agentes para que usen siempre ese servicio.
        <Cite source={SOURCES.ALPHA_VANTAGE_MCP} />
      </p>
      <p>
        Como la defensa del modelo no llega a cero, el diseño más seguro reparte
        la tríada. Un agente lector recibe las noticias, no tiene acceso a la
        cuenta ni herramientas de órdenes, y escribe un resumen. Usted lo lee y
        decide. Si quiere que un agente ponga la orden, ese segundo agente
        recibe solo lo que usted escribió, nunca lee texto de afuera, y cada
        orden espera su aprobación. El conector de Interactive Brokers en el
        directorio de Claude sigue la misma idea: el modelo redacta la orden y
        el cliente la revisa y la aprueba dentro de su cuenta.
        <Cite source={SOURCES.IBKR_CONNECTOR} />
      </p>
    </Prose>
    <InjectionDemo />
    <Callout title='La aprobación también se cansa'>
      <p>
        Un freno que pide aprobación sirve si usted lee lo que aprueba. Si el
        agente pide permiso decenas de veces al día, la tentación es aprobar
        todo sin mirar. Con menos herramientas y menos órdenes por revisar, cada
        aprobación recibe más atención.
      </p>
    </Callout>
  </LessonSection>
)
