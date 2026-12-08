import { LeverageLab } from '@/app/(es)/gestion-de-riesgo/components/leverage-lab'
import {
  CFD_LOSS_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { cfdLossRows } from '@/app/(es)/gestion-de-riesgo/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LeverageSection = () => (
  <LessonSection
    id='apalancamiento'
    title='El apalancamiento acerca la liquidación'
  >
    <Prose>
      <p>
        Con <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term>, la
        plataforma presta plata para abrir una posición más grande que el
        depósito. Con 10 a 1, $1 000 propios mueven una posición de $10 000: si
        el precio sube 1%, la cuenta gana $100, el 10% del depósito, y si baja
        10%, el depósito desaparece. El tamaño de la posición se calcula igual
        que sin préstamo, con la distancia al stop sobre la posición completa.
        La diferencia es que ahora la plataforma también vigila la cuenta.
      </p>
      <p>
        La plata propia que respalda la posición es el{' '}
        <Term term={TERMS.MARGEN}>margen</Term>, y mientras la posición siga
        abierta la plataforma exige conservar un mínimo. Si una pérdida deja la
        cuenta por debajo de ese mínimo, llega la{' '}
        <Term term={TERMS.LLAMADA_DE_MARGEN}>llamada de margen</Term> (margin
        call): hay que depositar más o reducir la posición. Si eso no ocurre a
        tiempo, la plataforma cierra la posición sin esperar al cliente, al
        precio que haya en ese momento. Ese cierre es una{' '}
        <Term term={TERMS.LIQUIDACION_FORZOSA}>liquidación forzosa</Term>.
      </p>
      <p>
        En Estados Unidos, al 6 de diciembre de 2026, la regla 4210 de FINRA
        exige un patrimonio mínimo de $2 000 para comprar con margen y un margen
        de mantenimiento de 25% del valor de mercado de lo comprado, y cada
        bróker puede exigir más.
        <Cite source={SOURCES.FINRA_4210} /> Si usted compra la mitad con plata
        prestada, la llamada de margen llega cuando el precio cae cerca de 33%.
      </p>
      <p>
        En los <Term term={TERMS.CFD}>CFD</Term> el apalancamiento puede ser
        mucho mayor. En 2018, la autoridad europea de valores, ESMA, puso topes
        al apalancamiento que los proveedores podían dar a clientes minoristas:
        30 a 1 en los pares de monedas principales, 20 a 1 en el oro y los
        índices principales, 5 a 1 en acciones individuales y 2 a 1 en
        criptomonedas. También los obligó a cerrar las posiciones cuando la
        plata propia de la cuenta baja a la mitad del margen exigido y a impedir
        que el cliente pierda más de lo que depositó.
        <Cite source={SOURCES.ESMA_2018} /> Con 30 a 1, ese cierre llega con un
        movimiento en contra de cerca de 1,7%, y uno de 3,3% se lleva el
        depósito entero. Esos topes y esa protección nacieron como reglas
        europeas, y una cuenta abierta desde Costa Rica con la filial de un
        proveedor registrada fuera de Europa puede no tener ninguno de los dos.
      </p>
    </Prose>
    <LeverageLab />
    <Prose>
      <p>
        Con los valores iniciales, 10 a 1 y el mínimo en la mitad del margen, la
        llamada de margen debía llegar con una caída de 5,3%, cuando todavía
        quedaba casi la mitad del depósito. El hueco antes de la sesión 14 llevó
        el precio de 2,4% a 8,8% por debajo de la entrada en un solo salto, y la
        plataforma vendió ahí, con 12% del depósito. Con 20 a 1, el mismo hueco
        deja la cuenta en negativo, y sin protección de saldo negativo esa
        diferencia es una deuda con la plataforma.
      </p>
      <p>
        Los reguladores que revisaron las cuentas de clientes minoristas de CFD
        y forex encontraron que la mayoría perdía. En Francia, la AMF siguió a
        14 799 clientes activos entre 2009 y 2012: más de 89% perdió plata en
        los cuatro años sumados, y entre quienes operaron los cuatro años la
        parte que perdía subió de 82% a cerca de 88%.
        <Cite source={SOURCES.AMF_2014} /> En España, de los 142 millones de
        euros que perdieron los clientes de CFD entre enero de 2015 y setiembre
        de 2016, 90 millones fueron comisiones y otros costos.
        <Cite source={SOURCES.CNMV_2017} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Cuántos clientes de CFD y forex perdieron plata'
      caption={
        <>
          Los periodos y las muestras son distintos, así que las cifras no se
          comparan una a una. Los avisos de los proveedores se refieren a sus
          propios clientes minoristas.
          <Cite source={SOURCES.ESMA_2018} />
          <Cite source={SOURCES.AMF_2014} />
          <Cite source={SOURCES.FCA_2016} />
          <Cite source={SOURCES.CNMV_2017} />
          <Cite source={SOURCES.SAXO_WARNING} />
          <Cite source={SOURCES.CMC_WARNING} />
          <Cite source={SOURCES.IG_CHARGES} />
          <Cite source={SOURCES.XTB_WARNING} />
        </>
      }
    >
      <CompareTable
        caption='Parte de los clientes minoristas de CFD y forex que perdió plata, según reguladores y proveedores'
        rowHeader='Dónde'
        columns={CFD_LOSS_COLUMNS}
        rows={cfdLossRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        Los topes redujeron las pérdidas, aunque la mayoría siguió perdiendo. En
        Australia, en los seis meses siguientes a una orden de ASIC con topes de
        apalancamiento entre 30 a 1 y 2 a 1, cierre por margen y protección de
        saldo negativo, las pérdidas netas de los clientes minoristas bajaron
        91%, de 372 millones a 33 millones de dólares australianos por
        trimestre. El periodo anterior incluía los trimestres más agitados del
        inicio de la pandemia.
        <Cite source={SOURCES.ASIC_2022} /> En Estados Unidos, el tope que se
        puso en 2010 al apalancamiento del forex minorista redujo cerca de 40%
        las pérdidas de quienes operaban con más apalancamiento.
        <Cite source={SOURCES.HEIMER_SIMSEK_2019} />
      </p>
      <p>
        Los fondos apalancados que cotizan en bolsa tienen otro problema: buscan
        el doble o el triple del movimiento de un solo día y se reajustan cada
        día. FINRA lo muestra con un índice que pasa de 100 a 90 y luego a 99,
        una baja de 1% en dos días. Un fondo que busca el doble del movimiento
        diario pasa de 100 a 80 y luego a 96: baja 4%, aunque cumplió su
        objetivo los dos días.
        <Cite source={SOURCES.FINRA_APALANCADOS} />
      </p>
      <p>
        Lo que se pierde operando no tiene seguro. Al 6 de diciembre de 2026,
        SIPC protege hasta $500 000 por cliente, de los cuales $250 000 pueden
        ser efectivo, cuando un bróker miembro de Estados Unidos quiebra y
        faltan los activos de sus clientes, y no exige que el cliente viva en
        ese país. No cubre las caídas de precio ni las operaciones de forex.
        <Cite source={SOURCES.SIPC} />
      </p>
    </Prose>
  </LessonSection>
)
