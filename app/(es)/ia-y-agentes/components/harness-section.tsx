import Link from 'next/link'

import { HarnessDesigner } from '@/app/(es)/ia-y-agentes/components/harness-designer'
import {
  SERVER_COLUMNS,
  SERVER_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/ia-y-agentes/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HarnessSection = () => (
  <LessonSection id='harness' title='El agente investiga y usted decide'>
    <Prose>
      <p>
        Un <Term term={TERMS.AGENTE}>agente de IA</Term> es un modelo de
        lenguaje que, además de responder, usa herramientas: lee archivos, corre
        comandos y consulta servicios hasta terminar una tarea. El programa que
        lo rodea, y que decide qué herramientas tiene y qué puede hacer sin
        preguntar, se llama <Term term={TERMS.HARNESS}>harness</Term>. Esta
        lección usa Claude Code como ejemplo porque su documentación describe
        cada pieza; otras herramientas tienen piezas parecidas, y el ejemplo no
        es una recomendación.
      </p>
      <p>En Claude Code, cada pieza es un archivo del proyecto:</p>
      <ul>
        <li>
          Una habilidad (skill) vive en{' '}
          <code>{'.claude/skills/<nombre>/SKILL.md'}</code>: instrucciones con
          un nombre y una descripción. Solo la descripción ocupa contexto, hasta
          que la tarea calza con ella o usted escribe <code>/nombre</code>.
          <Cite source={SOURCES.CC_SKILLS} />
        </li>
        <li>
          Un subagente (subagent) vive en <code>.claude/agents/</code>. Trabaja
          en su propio contexto, con las herramientas que nombre su campo{' '}
          <code>tools</code>, y le devuelve un resumen a la conversación
          principal. Si el campo falta, hereda todas las herramientas.
          <Cite source={SOURCES.CC_SUBAGENTS} />
        </li>
        <li>
          Los servidores <Term term={TERMS.MCP}>MCP</Term> se declaran en{' '}
          <code>.mcp.json</code> y conectan al agente con servicios de afuera,
          como datos de mercado o una cuenta en un bróker.
          <Cite source={SOURCES.MCP_INTRO} />
          <Cite source={SOURCES.CC_MCP} />
        </li>
        <li>
          Las reglas de permisos y los hooks van en{' '}
          <code>.claude/settings.json</code>.
          <Cite source={SOURCES.CC_SETTINGS} />
        </li>
      </ul>
      <p>
        Las reglas de permisos tienen tres listas. Lo que está en{' '}
        <code>allow</code> corre sin preguntar, lo que está en <code>ask</code>{' '}
        siempre pide su aprobación y lo que está en <code>deny</code> se niega.
        Claude Code las revisa en el orden deny, ask y allow, y gana la primera
        que calce. Las aplica el programa, no el modelo, y una regla deny con el
        nombre de una herramienta la saca del contexto del agente.
        <Cite source={SOURCES.CC_PERMISSIONS} />
      </p>
      <p>
        Lo que no aparece en ninguna lista depende del modo de permisos. Desde
        la versión 2.1.283, las sesiones interactivas en la terminal y en VS
        Code arrancan en modo auto: un modelo clasificador revisa cada acción y
        bloquea las que juzga riesgosas, y la documentación advierte que eso
        reduce las preguntas sin garantizar seguridad. En el modo dontAsk, todo
        lo que pediría permiso se niega. El modo bypassPermissions está pensado
        solo para contenedores o máquinas virtuales aislados y no protege contra
        la inyección de instrucciones. Una regla ask no se aprueba sola en
        ningún modo.
        <Cite source={SOURCES.CC_PERMISSION_MODES} />
      </p>
      <p>
        Un <Term term={TERMS.HOOK}>hook</Term> de tipo PreToolUse corre antes de
        cada llamada a las herramientas que nombra y puede responder allow,
        deny, ask o defer, aunque las reglas deny y ask se siguen evaluando. Si
        el script falla o se pasa de tiempo, la llamada sigue el flujo normal de
        permisos, salvo que el hook tenga la opción <code>onFailure</code> con
        el valor <code>block</code>, disponible desde la versión 2.1.295.
        <Cite source={SOURCES.CC_HOOKS} /> Por eso el freno firme para las
        órdenes está en las reglas, y el hook sirve como segunda capa o para
        llevar un registro.
      </p>
      <p>
        El aislamiento de Claude Code (sandbox) cubre los comandos de Bash,
        PowerShell y Monitor; los servidores MCP y los hooks corren fuera de él.
        <Cite source={SOURCES.CC_SANDBOXING} /> Una corrida sin pantalla con{' '}
        <code>claude -p</code> carga los servidores de <code>.mcp.json</code> y
        corre los hooks del proyecto sin preguntar, salvo con la opción{' '}
        <code>--bare</code>, que se salta hooks, habilidades, subagentes, MCP y
        CLAUDE.md. La documentación anuncia que <code>--bare</code> será el
        comportamiento por defecto de <code>-p</code>.
        <Cite source={SOURCES.CC_HEADLESS} /> Las tareas programadas en la nube
        arrancan en modo auto, pueden escribir a través de los conectores y
        actúan con su cuenta.
        <Cite source={SOURCES.CC_ROUTINES} />
      </p>
      <p>
        Quien programe su propio agente con el Agent SDK, en Python o
        TypeScript, usa el mismo motor. La aprobación humana se arma con la
        función <code>canUseTool</code>, que el SDK llama con cada herramienta
        que no quedó aprobada ni negada antes. El orden es: hooks, reglas deny,
        reglas ask, modo, reglas allow y, al final, <code>canUseTool</code>. Una
        herramienta aprobada antes nunca llega a esa función, y las reglas deny
        valen aun en bypassPermissions.
        <Cite source={SOURCES.SDK_OVERVIEW} />
        <Cite source={SOURCES.SDK_PERMISSIONS} />
        <Cite source={SOURCES.SDK_USER_INPUT} />
      </p>
      <p>
        Algunos servidores MCP de mercado solo leen datos, otros pueden mover
        plata y el de Interactive Brokers se limita a redactar órdenes que el
        cliente aprueba. La tabla resume lo que dice la documentación de cada
        uno al 7 de diciembre de 2026; nombrarlos no es recomendarlos. Anthropic
        no audita la seguridad de ningún servidor MCP ni lo administra.
        <Cite source={SOURCES.CC_SECURITY} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Qué puede hacer cada servidor de mercado'
      caption={
        <>
          Según la documentación de cada servidor (su README, su página o su
          ficha en el directorio de Claude), leída el 7 de diciembre de 2026.
          Que un servidor solo lea datos no lo vuelve inofensivo: sus noticias y
          transcripciones son texto de terceros.
          <Cite source={SOURCES.ALPACA_MCP} />
          <Cite source={SOURCES.MASSIVE_MCP} />
          <Cite source={SOURCES.ALPHA_VANTAGE_MCP} />
          <Cite source={SOURCES.FMP_CONNECTOR} />
          <Cite source={SOURCES.COINGECKO_MCP} />
          <Cite source={SOURCES.AGENTKIT} />
          <Cite source={SOURCES.IBKR_CONNECTOR} />
        </>
      }
    >
      <CompareTable
        caption='Servidores MCP de datos de mercado y de brókeres: qué ofrecen, si pueden poner órdenes y qué advierte su documentación.'
        rowHeader='Servidor'
        columns={SERVER_COLUMNS}
        rows={SERVER_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        El laboratorio arma un harness para investigar: una habilidad que
        escribe notas, un subagente que corre backtests y, si usted quiere, un
        servidor de datos y un bróker. Con un bróker en papel, el agente{' '}
        <Term term={TERMS.OPERAR_EN_PAPEL}>opera en papel</Term>, con plata
        ficticia; con uno en vivo, cada orden mueve plata real. Pruebe qué
        frenos detienen las órdenes en una sesión con usted y en una corrida
        programada.
      </p>
    </Prose>
    <HarnessDesigner />
    <Prose>
      <p>
        La lección <Link href='/bots-de-trading'>Bots de trading</Link> trata
        los límites que evitan un desastre cuando un programa opera solo. Con un
        agente, esos límites siguen valiendo, y se suma un riesgo más: el modelo
        puede equivocarse o ser engañado.
      </p>
    </Prose>
  </LessonSection>
)
