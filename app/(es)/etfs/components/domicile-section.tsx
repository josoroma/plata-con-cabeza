import { DomicileComparator } from '@/app/(es)/etfs/components/domicile-comparator'
import {
  DOMICILE_COLUMNS,
  DOMICILE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/etfs/constants'
import {
  domicileExampleColumns,
  domicileExampleRows,
  domicileFacts,
} from '@/app/(es)/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DomicileSection = () => {
  const facts = domicileFacts()
  const columns = domicileExampleColumns()
  const rows = domicileExampleRows()

  return (
    <LessonSection
      id='domicilio'
      title='El país del fondo cambia los impuestos'
    >
      <Prose>
        <p>
          El <Term term={TERMS.DOMICILIO}>domicilio</Term> de un fondo es el
          país donde está constituido. Para quien invierte desde Costa Rica hay
          dos que pesan: Estados Unidos, donde están IVV, VOO y SPY, e Irlanda,
          sede de muchos fondos europeos que siguen las normas{' '}
          <Term term={TERMS.UCITS}>UCITS</Term>. Según State Street, más de tres
          cuartas partes de los ETF europeos están domiciliados en Irlanda.
          <Cite source={SOURCES.SSGA_UCITS} /> Un mismo índice se consigue en
          los dos domicilios: el S&amp;P 500 está en IVV y en CSPX.
        </p>
        <h3>Los dividendos pierden más en un fondo estadounidense</h3>
        <p>
          Al {facts.asOf}, Estados Unidos tiene tratado de impuestos sobre la
          renta con Irlanda y no con Costa Rica.
          <Cite source={SOURCES.IRS_TRATADOS} /> Sin tratado, los dividendos de
          fuente estadounidense que recibe una persona no residente pagan una{' '}
          <Term term={TERMS.RETENCION}>retención</Term> fija de{' '}
          {facts.usWithholding}.
          <Cite source={SOURCES.IRS_NO_RESIDENTES} /> Un fondo domiciliado en
          Estados Unidos recibe completos los dividendos de sus empresas, y la
          retención de {facts.usWithholding} se aplica cuando el fondo le paga a
          usted.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          En un fondo irlandés con acciones de Estados Unidos, la retención
          sobre esos dividendos es de {facts.irishWithholding} y ocurre dentro
          del fondo, por el tratado entre los dos países; lo que el fondo
          reparte a quienes no viven en Irlanda no lleva retención irlandesa.
          Las dos afirmaciones vienen de State Street, un emisor de fondos, y no
          de una fuente oficial.
          <Cite source={SOURCES.SSGA_UCITS} /> Estados Unidos, por lo general,
          no retiene sobre los dividendos que paga una sociedad extranjera.
          <Cite source={SOURCES.IRS_PUB_515} />
        </p>
        <h3>Estados Unidos también grava la herencia de un no residente</h3>
        <p>
          Si una persona que no es ciudadana ni residente de Estados Unidos
          muere con bienes situados en ese país por más de {facts.threshold}, su
          sucesión debe presentar allá una declaración del impuesto sucesorio.
          <Cite source={SOURCES.IRS_SUCESIONES} /> Las acciones de empresas
          estadounidenses cuentan como bienes situados en Estados Unidos, y las
          participaciones de un ETF domiciliado allá, por lo general, también.
          <Cite source={SOURCES.USC_2104} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Las tarifas van de{' '}
          {facts.lowestRate} a {facts.highestRate}, menos un crédito de{' '}
          {facts.credit}, que equivale al impuesto sobre los primeros{' '}
          {facts.threshold}.
          <Cite source={SOURCES.USC_2001} />
          <Cite source={SOURCES.IRS_706_NA} /> Con {facts.estateHolding} en un
          ETF estadounidense, el impuesto estimado sin deducciones ni tratado es
          de {facts.estateTax}.
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Las participaciones de un
          fondo irlandés, por lo general, no cuentan como bienes situados en
          Estados Unidos.
          <Cite source={SOURCES.TAXES_FOR_EXPATS} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='El mismo índice en dos domicilios'
        caption={
          <>
            Reglas al {facts.asOf} para una persona residente en Costa Rica que
            no es ciudadana ni residente de Estados Unidos. Las comisiones son
            las de los fondos del S&amp;P 500 de la tabla de referencia.
            <Cite source={SOURCES.IRS_NO_RESIDENTES} />
            <Cite source={SOURCES.SSGA_UCITS} />
            <Cite source={SOURCES.IRS_SUCESIONES} />
            <Cite source={SOURCES.TAXES_FOR_EXPATS} />
            <Cite source={SOURCES.ISHARES_IVV} />
            <Cite source={SOURCES.SSGA_SPY} />
            <Cite source={SOURCES.JUSTETF_CSPX} />
            <Cite source={SOURCES.JUSTETF_SPYL} />
          </>
        }
      >
        <CompareTable
          caption='Comparación entre un ETF domiciliado en Estados Unidos y uno domiciliado en Irlanda'
          rowHeader='Rasgo'
          columns={DOMICILE_COLUMNS}
          rows={DOMICILE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Con números: suponga {facts.exampleBalance} en un fondo del S&amp;P
          500 y un dividendo de {facts.exampleYield} al año. Es un supuesto,
          cercano al {facts.indexYield} que State Street publicaba para el
          índice al {facts.indexYieldDate}.
          <Cite source={SOURCES.SSGA_SPY} /> Sumando retención y comisión, el
          fondo estadounidense cuesta {facts.savingLow} más al año que CSPX y{' '}
          {facts.savingHigh} más que SPYL.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title={`Lo que se pierde al año con ${facts.exampleBalance} en el S&P 500`}
        caption={
          <>
            Ilustración con un dividendo supuesto de {facts.exampleYield} al
            año, igual para los tres fondos, y la ley de Costa Rica vigente al{' '}
            {facts.asOf}, que no grava estos dividendos. La retención de VOO
            ocurre cuando el fondo le paga a usted; la de los fondos irlandeses,
            dentro del fondo. Las comisiones de CSPX y SPYL son de justETF; la
            de VOO viene de un agregador y no se cotejó con Vanguard, aunque
            IVV, del mismo índice, cobra lo mismo según BlackRock.
            <Cite source={SOURCES.JUSTETF_CSPX} />
            <Cite source={SOURCES.JUSTETF_SPYL} />
            <Cite source={SOURCES.STOCKANALYSIS_VOO} />
            <Cite source={SOURCES.ISHARES_IVV} />
          </>
        }
      >
        <CompareTable
          caption='Retención, comisión y costo anual de tres fondos del S&P 500 para un residente en Costa Rica'
          rowHeader='Por año'
          columns={columns}
          rows={rows}
        />
      </FigureFrame>
      <Prose>
        <p>
          El simulador repite la cuenta con el saldo, el dividendo y los años
          que usted elija, y marca si el saldo pasa del umbral del impuesto
          sucesorio.
        </p>
      </Prose>
      <DomicileComparator />
      <Prose>
        <h3>El fondo irlandés se compra en bolsas europeas</h3>
        <p>
          Los ETF de Estados Unidos suelen tener más liquidez en pantalla y
          diferenciales más estrechos. En los UCITS la negociación se reparte
          entre varias bolsas europeas, y la liquidez visible puede verse menor.
          <Cite source={SOURCES.SSGA_UCITS} /> Un mismo fondo irlandés cotiza en
          varias bolsas y monedas, y pagar en una moneda distinta de la suya
          suma un costo de cambio.
        </p>
        <p>
          También hace falta un bróker que llegue a esas bolsas. Al {facts.asOf}
          , Costa Rica aparece en la lista de países donde Interactive Brokers
          abre cuentas.
          <Cite source={SOURCES.IBKR_PAISES} /> Ese bróker no deja a sus
          clientes minoristas del Espacio Económico Europeo y del Reino Unido
          comprar productos sin documento de datos fundamentales (KID), como los
          ETF de Estados Unidos. Una persona residente en Costa Rica no está en
          ese grupo.
          <Cite source={SOURCES.IBKR_PRIIPS} /> Hapi publica un método de
          depósito para Costa Rica, y Schwab International incluye al país en su
          formulario de apertura, lo que no garantiza que apruebe la cuenta.
          <Cite source={SOURCES.HAPI_TARIFAS} />
          <Cite source={SOURCES.SCHWAB_INTERNACIONAL} /> Ninguna de esas páginas
          confirma que una cuenta abierta desde Costa Rica pueda comprar un
          fondo irlandés en una bolsa europea. Antes de transferir la plata,
          confirme con el bróker que su cuenta puede comprar el fondo que le
          interesa.
        </p>
      </Prose>
      <Callout tone='tico' title='Costa Rica no grava hoy estos dividendos'>
        <p>
          Al {facts.asOf}, la Ley 10381, vigente desde el 2 de octubre de 2023,
          define como renta de fuente costarricense solo la que se genera dentro
          del territorio, y grava rentas pasivas del exterior únicamente cuando
          las recibe cierto tipo de entidad de un grupo multinacional.
          <Cite source={SOURCES.LEY_10381} /> Según KPMG, hoy ese impuesto no
          alcanza a las personas físicas.
          <Cite source={SOURCES.KPMG_25796} />
        </p>
        <p>
          El expediente 25.796, presentado por el Poder Ejecutivo el 22 de
          setiembre de 2026, gravaría con {facts.billRate} los dividendos,
          intereses y ganancias de capital del exterior de todos los residentes,
          personas físicas incluidas.
          <Cite source={SOURCES.NACION_25796} />
          <Cite source={SOURCES.KPMG_25796} /> Al {facts.asOf} sigue en la
          Comisión de Asuntos Hacendarios, sin dictamen.
          <Cite source={SOURCES.DELFINO_25796} /> Es un proyecto, no una ley, y
          los resúmenes citados no dicen cómo trataría a un fondo extranjero que
          acumula. Antes de escoger un domicilio por razones fiscales, confirme
          su caso con un profesional en tributación.
        </p>
      </Callout>
    </LessonSection>
  )
}
