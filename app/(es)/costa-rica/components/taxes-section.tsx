import { EstateLab } from '@/app/(es)/costa-rica/components/estate-lab'
import { TaxTable } from '@/app/(es)/costa-rica/components/tax-table'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TaxesSection = () => (
  <LessonSection id='impuestos' title='Qué cobra cada país sobre su ganancia'>
    <Prose>
      <p>
        Al 6 de diciembre de 2026, los intereses, los dividendos y las ganancias
        de capital de fuente costarricense pagan 15% en Costa Rica. Los
        intereses y los dividendos llegan con ese impuesto ya retenido por quien
        los paga, como impuesto único. Los intereses de cuentas de ahorro y
        corrientes están exentos, y en un fondo local el impuesto lo paga el
        fondo, así que usted queda exento sobre esa parte. Una pérdida al vender
        valores solo se compensa con ganancias de capital de los 12 meses
        anteriores o de los tres años siguientes.
        <Cite source={SOURCES.LEY_9635} />
      </p>
      <p>
        La renta de afuera se rige por la Ley 10381, vigente desde el 2 de
        octubre de 2023. Esa ley define la renta costarricense por geografía: la
        que se genera dentro del territorio, sin importar de dónde salió el
        capital ni dónde se negocia. La{' '}
        <Term term={TERMS.RENTA_DE_FUENTE_EXTRANJERA}>
          renta de fuente extranjera
        </Term>{' '}
        pasiva solo se grava cuando la recibe una entidad de un grupo
        multinacional sin sustancia económica en el país, así que hoy no alcanza
        a una persona física.
        <Cite source={SOURCES.LEY_10381} />
        <Cite source={SOURCES.KPMG_25796} /> Lo que cuenta es dónde está
        invertido el capital: los intereses de un bono costarricense siguen
        siendo renta costarricense aunque el bono esté en una cuenta afuera.
        <Cite source={SOURCES.LEY_10381} /> Antes de octubre de 2023,
        Tributación aplicaba una lectura más amplia, que gravaba la renta
        extranjera obtenida con capital costarricense, y los tribunales
        tributarios en general la aceptaron.
        <Cite source={SOURCES.ECIJA_TERRITORIALIDAD} />
      </p>
      <p>
        El expediente 25.796, que el Poder Ejecutivo presentó el 22 de setiembre
        de 2026, gravaría con una tarifa general de 15% los dividendos, los
        intereses, las rentas y las ganancias de capital de fuente extranjera de
        todos los residentes, personas incluidas. El impuesto pagado afuera se
        rebajaría de la base en vez de acreditarse, y las pérdidas en el
        exterior no se reconocerían.
        <Cite source={SOURCES.KPMG_25796} />
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} /> En el ejemplo de La
        Nación, una renta de $10 000 que pagó $1 500 de impuesto afuera dejaría
        una base de $8 500 en Costa Rica.
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} /> Al 6 de diciembre de
        2026, el proyecto estaba en la Comisión de Asuntos Hacendarios, sin
        dictamen ni votaciones.
        <Cite source={SOURCES.DELFINO_25796} />
      </p>
      <p>
        Estados Unidos cobra por su lado y, al 6 de diciembre de 2026, Costa
        Rica no tenía tratado de renta con ese país.
        <Cite source={SOURCES.IRS_TRATADOS} /> Por eso, el bróker aplica una{' '}
        <Term term={TERMS.RETENCION_SOBRE_DIVIDENDOS}>
          retención sobre dividendos
        </Term>{' '}
        de 30% a cada dividendo que una empresa o un ETF estadounidense le paga
        a un no residente.
        <Cite source={SOURCES.IRS_NO_RESIDENTES} /> El bróker sabe que usted no
        es estadounidense por el{' '}
        <Term term={TERMS.W_8BEN}>formulario W-8BEN</Term> que firma al abrir la
        cuenta. Con esa misma documentación, los intereses de depósitos
        bancarios y de la mayoría de bonos registrados, incluidos los del
        Tesoro, quedan exentos, y lo retenido se reporta en el formulario
        1042-S.
        <Cite source={SOURCES.IRS_INTERESES} />
        <Cite source={SOURCES.IRS_PUB_515} /> La ganancia al vender no paga
        impuesto allá si usted pasa menos de 183 días al año en Estados Unidos.
        <Cite source={SOURCES.IRS_GANANCIAS} />
      </p>
      <p>
        El <Term term={TERMS.DOMICILIO_DEL_FONDO}>domicilio del fondo</Term>{' '}
        cambia la cuenta. Un ETF domiciliado en Irlanda bajo la norma{' '}
        <Term term={TERMS.UCITS}>UCITS</Term> que tiene acciones de Estados
        Unidos paga una retención de 15% dentro del fondo, por el tratado entre
        esos dos países, e Irlanda no le retiene nada a un inversionista que no
        reside allá.
        <Cite source={SOURCES.SSGA_UCITS} /> A cambio, esos fondos se negocian
        en bolsas europeas, con menos volumen visible en pantalla y{' '}
        <Term term={TERMS.DIFERENCIAL_DE_COMPRA_Y_VENTA}>
          diferenciales de compra y venta
        </Term>{' '}
        más amplios.
        <Cite source={SOURCES.SSGA_UCITS} /> Para comprarlos hace falta un
        bróker con acceso a esas bolsas. Interactive Brokers publica su tarifa
        para bolsas europeas, y su restricción a los fondos sin documento KID
        aplica solo a clientes minoristas de Europa y el Reino Unido.
        <Cite source={SOURCES.IBKR_COMISIONES_EUROPA} />
        <Cite source={SOURCES.IBKR_PRIIPS} />
      </p>
      <p>
        Al fallecer aparece otro impuesto. Con las reglas vigentes al 6 de
        diciembre de 2026, Estados Unidos cobra un{' '}
        <Term term={TERMS.IMPUESTO_SUCESORIO}>impuesto sucesorio</Term> a los
        extranjeros no residentes sobre sus bienes situados en ese país, y las
        acciones de sociedades estadounidenses, incluidos los ETF domiciliados
        allá, cuentan como tales.
        <Cite source={SOURCES.USC_2104} />
        <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Si esos bienes pasan de
        $60 000, los herederos deben presentar el formulario 706-NA y pagar
        dentro de los nueve meses siguientes al fallecimiento. El impuesto va de
        18% a 40%, con un crédito de $13 000 que equivale al impuesto sobre los
        primeros $60 000.
        <Cite source={SOURCES.IRS_SUCESIONES} />
        <Cite source={SOURCES.IRS_706_NA} />
        <Cite source={SOURCES.USC_2001} /> Los depósitos bancarios y la deuda
        con interés de cartera, como los bonos del Tesoro, no cuentan, y un ETF
        irlandés, por ser una sociedad extranjera, por lo general queda fuera.
        <Cite source={SOURCES.USC_2105} />
        <Cite source={SOURCES.TAXES_FOR_EXPATS} />
      </p>
    </Prose>
    <EstateLab />
    <TaxTable />
    <Callout tone='tico' title='Un mismo dólar, tres cargas distintas'>
      <p>
        Al 6 de diciembre de 2026, para una persona que reside en Costa Rica,
        los intereses de un CDP local pagan 15% aquí. A un ETF domiciliado en
        Estados Unidos le retienen 30% de cada dividendo allá y nada aquí; a uno
        domiciliado en Irlanda, 15% dentro del fondo. Si el expediente 25.796 se
        aprobara como se presentó, la renta de afuera pagaría además 15% aquí
        sobre lo que quede después del impuesto extranjero. Estas reglas
        cambian, y cada caso tiene detalles propios: confirme el suyo con un
        profesional tributario.
        <Cite source={SOURCES.LEY_9635} />
        <Cite source={SOURCES.IRS_NO_RESIDENTES} />
        <Cite source={SOURCES.SSGA_UCITS} />
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} />
      </p>
    </Callout>
  </LessonSection>
)
