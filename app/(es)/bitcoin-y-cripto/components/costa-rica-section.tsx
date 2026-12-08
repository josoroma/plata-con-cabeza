import { PurchaseCost } from '@/app/(es)/bitcoin-y-cripto/components/purchase-cost'
import {
  HOLD_COLUMNS,
  HOLD_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostaRicaSection = () => (
  <LessonSection id='costa-rica' title='Cripto desde Costa Rica'>
    <Prose>
      <p>
        En Costa Rica las criptomonedas no son moneda de curso legal y tampoco
        están prohibidas. Comprar, tener y vender es legal, y nadie está
        obligado a aceptarlas como pago.
        <Cite source={SOURCES.LEY_10961_DELFINO} />
      </p>
      <p>
        La Asamblea Legislativa aprobó en mayo de 2026 una reforma a la ley
        contra el lavado de dinero. Se publicó el 19 de junio de 2026 como Ley
        10961 y rige desde el 19 de setiembre de 2026.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> Obliga a los proveedores
        de servicios de activos virtuales (<Term term={TERMS.PSAV}>PSAV</Term>)
        a inscribirse ante la SUGEF, identificar a sus clientes y reportar
        operaciones sospechosas. Los bancos no pueden operar con proveedores sin
        inscribir.
        <Cite source={SOURCES.LEY_10961_LEXLATIN} />
      </p>
      <p>
        La inscripción no es una licencia. La ley no revisa la solvencia de las
        plataformas, no regula cómo tratan a sus clientes y no crea ninguna
        protección para el inversionista.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> El CONASSIF debía emitir
        el reglamento dentro de los tres meses siguientes a la entrada en
        vigencia. Al 6 de diciembre de 2026, esta lección no pudo confirmar que
        se hubiera publicado.
      </p>
    </Prose>
    <Callout tone='tico' title='Inscrito no significa supervisado'>
      <p>
        Un banco, un puesto de bolsa o una operadora de pensiones están
        supervisados: una superintendencia revisa su capital y su conducta. Una
        plataforma de cripto inscrita ante la SUGEF solo cumple controles contra
        el lavado. Si quiebra o la roban, no hay garantía de depósitos ni
        autoridad local que responda por su saldo.
      </p>
    </Callout>
    <Prose>
      <p>
        Entrar desde colones tiene un costo que no siempre aparece como
        comisión. El 6 de diciembre de 2026, los anuncios del mercado entre
        personas de Binance vendían USDT entre ₡447,50 y ₡471,00,
        <Cite source={SOURCES.BINANCE_P2P} /> cuando el tipo de cambio de venta
        de referencia era ₡445,26.
        <Cite source={SOURCES.HACIENDA_RATE} /> Esa diferencia va de 0,5% a
        5,8%. Encima está la comisión por operar: 0,10% en Binance
        <Cite source={SOURCES.BINANCE_FEES} /> y de 0,40% a 0,80% en el nivel de
        entrada de Kraken Pro.
        <Cite source={SOURCES.KRAKEN_FEES} />
      </p>
    </Prose>
    <PurchaseCost />
    <FigureFrame
      kind='Comparación'
      title='Tres rutas para un residente en Costa Rica'
      caption='Condiciones al 6 de diciembre de 2026. Las lecciones 2 y 4 detallan los brókeres, los ETF y sus impuestos.'
    >
      <CompareTable
        caption='Plataforma extranjera, autocustodia y ETF al contado comparados por acceso, costos, regulación, fallos y moneda'
        rowHeader='Criterio'
        columns={HOLD_COLUMNS}
        rows={HOLD_ROWS}
      />
    </FigureFrame>
    <Prose>
      <h3>Impuestos</h3>
      <p>
        Costa Rica no tiene una ley tributaria específica para cripto. El único
        criterio oficial conocido es un oficio de la Dirección General de
        Tributación de agosto de 2023. Las trata como activos intangibles: sus
        ganancias caen en el impuesto sobre rentas y ganancias de capital, de
        15%, o en el de utilidades si forman parte de un negocio, y las
        comisiones de intercambio y custodia pagan IVA.
        <Cite source={SOURCES.DGT_OFICIO} />
      </p>
      <p>
        El oficio es una respuesta informativa, no una norma. No resuelve si la
        ganancia de una persona en una plataforma extranjera es de fuente
        costarricense, y ese punto sigue abierto. Además, el expediente 25.796,
        presentado el 22 de setiembre de 2026, propone gravar las rentas pasivas
        y ganancias de fuente extranjera. Al 6 de diciembre de 2026 seguía en
        comisión, sin dictamen.
        <Cite source={SOURCES.EXPEDIENTE_25796} />
      </p>
      <p>
        Con reglas en movimiento, lo prudente es guardar el registro de cada
        compra y cada venta (fecha, cantidad y precio en colones) y revisar su
        caso con un profesional en impuestos antes de declarar.
      </p>
    </Prose>
  </LessonSection>
)
