import Link from 'next/link'

import { TokenCostLab } from '@/app/(es)/ia-y-agentes/components/token-cost-lab'
import {
  PRICE_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/(es)/ia-y-agentes/constants'
import { costFacts, priceRows } from '@/app/(es)/ia-y-agentes/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const facts = costFacts()

  return (
    <LessonSection
      id='costos-y-reglas'
      title='Un agente cuesta plata, y con IA las reglas valen igual'
    >
      <Prose>
        <p>
          La API de Claude cobra por <Term term={TERMS.TOKEN}>token</Term>, el
          pedazo de texto con que el modelo lee y escribe, con un precio para la
          entrada y otro, más alto, para la salida. La{' '}
          <Term term={TERMS.CACHE}>caché de instrucciones</Term> abarata la
          parte que se repite en cada llamada: escribirla por una hora cuesta el
          doble de la entrada y leerla cuesta una fracción.
          <Cite source={SOURCES.API_PRICING} /> Los planes de suscripción que
          incluyen Claude Code cobran una cuota fija con límites de uso: al 7 de
          diciembre de 2026, Pro costaba {facts.pro} al mes, o {facts.proAnnual}{' '}
          al mes con pago anual; Max, {facts.max}, y Ultra, {facts.ultra}, sin
          impuestos.
          <Cite source={SOURCES.CLAUDE_PLANS} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Precios de la API por millón de tokens'
        caption={
          <>
            En dólares, precios de lista al 7 de diciembre de 2026. Haiku 5.5
            cobra una tarifa más alta cuando una instrucción pasa de{' '}
            {facts.longPrompt} tokens. La tabla muestra la caché de una hora,
            que es la que usa el laboratorio.
            <Cite source={SOURCES.API_PRICING} />
          </>
        }
      >
        <CompareTable
          caption='Precio por millón de tokens de entrada, de escritura y lectura de la caché de una hora y de salida, por modelo.'
          rowHeader='Modelo'
          columns={PRICE_COLUMNS}
          rows={priceRows()}
        />
      </FigureFrame>
      <Prose>
        <p>
          Un agente que vigila el mercado durante la sesión hace muchas llamadas
          al día. El laboratorio arranca con valores supuestos: una corrida cada
          15 minutos durante 6,5 horas, 26 al día, y la cuenta de un
          inversionista pequeño. Con ellos muestra qué parte de la cuenta se
          come la factura en un año. Los colones salen del{' '}
          <Term term={TERMS.TIPO_DE_CAMBIO}>tipo de cambio</Term> de venta en
          los bancos estatales.
        </p>
      </Prose>
      <TokenCostLab />
      <Prose>
        <p>
          La política de uso de Anthropic, vigente desde el 12 de noviembre de
          2026, trata las finanzas como un área de alto riesgo. Una
          recomendación personalizada de comprar, vender, mantener o repartir
          plata entre inversiones específicas exige dos cosas: que una persona
          calificada la revise de verdad, con autoridad para cambiarla, antes de
          entregarla como consejo o de usarla para ejecutar una decisión, y que
          a la persona afectada se le diga con claridad que se usó IA. La misma
          política hace a cada usuario responsable de lo que hagan sus agentes
          con herramientas o sistemas conectados.
          <Cite source={SOURCES.USAGE_POLICY} /> No aclara si alguien que revisa
          recomendaciones para su propia cuenta califica como esa persona; esta
          lección no resuelve esa duda y no es asesoría legal.
        </p>
        <p>
          Los reguladores le aplican a la IA las reglas que ya tenían. En
          Estados Unidos, la SEC propuso en julio de 2023 una regla sobre
          conflictos de interés en el uso de analítica predictiva por parte de
          corredores y asesores, y la retiró el 12 de junio de 2025.
          <Cite source={SOURCES.SEC_PREDICTIVE_ANALYTICS} /> FINRA recordó en
          junio de 2024 que sus reglas son neutrales frente a la tecnología y
          valen igual para la IA generativa.
          <Cite source={SOURCES.FINRA_24_09} /> Su informe de supervisión para
          2026, publicado el 9 de diciembre de 2025, trató por primera vez los
          agentes de IA, con riesgos como actuar sin validación humana o ir más
          allá de la autoridad que se les dio.
          <Cite source={SOURCES.FINRA_2026_REPORT} /> El personal de la CFTC
          publicó el 5 de diciembre de 2024 un recordatorio de las obligaciones
          que ya tienen las entidades que regula cuando usan IA.
          <Cite source={SOURCES.CFTC_AI_ADVISORY} />
        </p>
        <p>
          En la Unión Europea, ESMA declaró en mayo de 2024 que las empresas de
          inversión siguen obligadas a actuar en el mejor interés del cliente
          aunque usen IA, que deben explicar el papel de la IA en sus decisiones
          de inversión y que su órgano de dirección responde por su uso.
          <Cite source={SOURCES.ESMA_AI} /> Según un resumen de su anexo III (el
          texto oficial no se pudo abrir), la Ley de IA europea clasifica como
          de alto riesgo, entre los usos financieros, la evaluación de crédito
          de personas y el precio de los seguros de vida y de salud; el trading
          y la asesoría de inversión no están en esa lista.
          <Cite source={SOURCES.EU_AI_ACT} /> El reglamento ómnibus de IA,
          vigente desde el 27 de julio de 2026, aplazó hasta el 2 de diciembre
          de 2027 las obligaciones para esos sistemas de alto riesgo.
          <Cite source={SOURCES.EP_OMNIBUS} />
        </p>
      </Prose>
      <Callout tone='tico' title='En Costa Rica'>
        <p>
          En febrero de 2026, según CRHoy, el superintendente de SUGEVAL dijo
          que el país no se apresuraría a regular la IA ni la automatización
          financiera, que todavía no saldrían normas y que las cuatro
          superintendencias y el CONASSIF estudiaban esos temas en un grupo de
          trabajo.
          <Cite source={SOURCES.CRHOY_SUGEVAL} /> Las fuentes revisadas para
          esta lección, al 7 de diciembre de 2026, no muestran una norma
          posterior. En junio de 2026, El Observador atribuyó a SUGEVAL el
          principio de «misma actividad, mismo riesgo, misma regulación»: usar
          IA no saca a nadie de la supervisión.
          <Cite source={SOURCES.OBSERVADOR_SUGEVAL} /> La Bolsa Nacional de
          Valores, citada por Infobae, sostiene que la IA no debe reemplazar la
          decisión final de inversión ni la supervisión humana en operaciones de
          alto impacto, y que la escasez de datos locales puede debilitar
          herramientas hechas para mercados más grandes.
          <Cite source={SOURCES.INFOBAE_BOLSA} />
        </p>
        <p>
          Los videos falsos hechos con IA ya circulan en el país. En mayo de
          2026, un banco alertó sobre un video falso de su presidente ejecutivo,
          hecho con IA para promover una inversión fraudulenta, que circulaba en
          redes sociales.
          <Cite source={SOURCES.DELFINO_VIDEO_FALSO} /> En junio, la Asociación
          Bancaria Costarricense advirtió que la IA vuelve más convincentes las
          estafas de siempre.
          <Cite source={SOURCES.OBSERVADOR_ABC} /> Un video en el que una figura
          conocida promete ganancias con IA no prueba nada: la oferta se
          verifica en los canales oficiales de la persona o de la institución y
          en el Registro Nacional de Valores e Intermediarios de SUGEVAL. La
          lección <Link href='/costa-rica'>Invertir desde Costa Rica</Link>{' '}
          explica cómo consultarlo.
        </p>
      </Callout>
      <Prose>
        <p>
          La IA sí ha mostrado ayuda medible en tareas bien definidas. En un
          experimento de 2023, programadores con GitHub Copilot terminaron una
          tarea 55,8% más rápido.
          <Cite source={SOURCES.COPILOT} /> En otro, con 758 consultores de BCG,
          los que usaron GPT-4 en tareas dentro de lo que la IA hacía bien
          completaron 12,2% más tareas, 25,1% más rápido y con más de 40% de
          mejora en la calidad; en una tarea elegida para quedar fuera de esa
          zona, acertaron 19 puntos porcentuales menos. Los autores llaman a ese
          borde irregular la frontera dentada.
          <Cite source={SOURCES.DELL_ACQUA} />
        </p>
        <p>
          La ayuda tampoco es automática. En un ensayo de METR de 2025, los 16
          desarrolladores con experiencia que participaron tardaron 19% más con
          herramientas de IA, aunque al terminar creían haber trabajado 20% más
          rápido. METR advierte que esos resultados están desactualizados y
          publicó datos nuevos en febrero de 2026.
          <Cite source={SOURCES.METR} /> En la prueba Finance Agent de Vals AI,
          con 449 preguntas de trabajo de analista sobre reportes a la SEC, la
          precisión de 48 modelos con crédito parcial iba de 44,78% a 69,47% al
          2 de diciembre de 2026.
          <Cite source={SOURCES.VALS_FINANCE_AGENT} />
        </p>
        <p>
          Para un inversionista, eso apunta a usos con revisión: resumir
          reportes y noticias pidiendo la fuente de cada cifra, escribir y
          probar el código de un backtest, llevar la bitácora de operaciones y
          vigilar alertas. Preguntarle a un chatbot si una acción va a subir, o
          dejar que un agente opere solo, no tiene respaldo en la evidencia de
          esta lección.
        </p>
      </Prose>
      <Callout
        tone='cuidado'
        title='Dos maneras rápidas de perder plata con la IA'
      >
        <p>
          La primera es dejar que un agente mande órdenes reales sin que usted
          las apruebe: al 7 de diciembre de 2026, ninguna prueba citada aquí
          muestra un agente que le gane a un índice pasivo después de costos,
          durante varios años y después de su fecha de corte; la inyección de
          instrucciones no está resuelta, y los tokens se cobran aunque el
          agente se equivoque. La segunda es pagar por un producto que promete
          ganancias con «trading con IA»: la promesa no prueba nada, y la
          lección <Link href='/bots-de-trading'>Bots de trading</Link> repasa
          las señales de estafa que usan esa etiqueta.
        </p>
      </Callout>
    </LessonSection>
  )
}
