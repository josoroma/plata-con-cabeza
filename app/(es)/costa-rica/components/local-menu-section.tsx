import { RealEstateChart } from '@/app/(es)/costa-rica/components/real-estate-chart'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LocalMenuSection = () => (
  <LessonSection id='menu-local' title='Lo que se compra sin salir del país'>
    <Prose>
      <p>
        El producto local más conocido es el{' '}
        <Term term={TERMS.CDP}>certificado de depósito a plazo, o CDP</Term>. En
        setiembre de 2026, un CDP a 12 meses se pactó en promedio a 5,7% bruto
        en colones (5,4% en los bancos estatales y 5,5% en los privados) y a
        4,7% en dólares (4,1% y 5,0%).
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Son tasas de antes del 27 de
        noviembre de 2026, cuando la{' '}
        <Term term={TERMS.TPM}>Tasa de Política Monetaria</Term> bajó a 2,75%.
        <Cite source={SOURCES.BCCR_TPM_2026_11} />
      </p>
      <p>
        De los intereses, la entidad rebaja 15% como{' '}
        <Term term={TERMS.RETENCION_EN_LA_FUENTE}>retención en la fuente</Term>,
        y con eso el impuesto queda pagado. La Ley 9635 fijó para los títulos
        del Banco Popular y de las cooperativas una tarifa transitoria menor,
        que sube un punto por año hasta llegar a 15%.
        <Cite source={SOURCES.LEY_9635} /> Salir antes del plazo depende de la
        entidad: algunas cobran una comisión y otras, como BAC, no lo permiten.
        <Cite source={SOURCES.NACION_CDP_COLONES_2026_05} />
        <Cite source={SOURCES.BAC_CDP} /> Los mínimos son bajos. En agosto de
        2026 iban de ₡10 000 en el Banco Popular a ₡250 000 en BAC para un CDP
        en colones, y empezaban en $100 en el Banco Nacional, el BCR y varias
        cooperativas para uno en dólares.
        <Cite source={SOURCES.EF_CDP_COLONES_2026_08} />
        <Cite source={SOURCES.EF_CDP_DOLARES_2026_08} />
      </p>
      <p>
        Un fondo de inversión junta la plata de muchas personas y la invierte
        según lo que dice su prospecto. Lo administra una{' '}
        <Term term={TERMS.SAFI}>SAFI</Term>: en marzo de 2026 había 12, con 98
        fondos, y los de mercado de dinero tenían 53% de los activos de la
        industria.
        <Cite source={SOURCES.CHACON_FONDOS} /> Un{' '}
        <Term term={TERMS.FONDO_DE_MERCADO_DE_DINERO}>
          fondo de mercado de dinero
        </Term>{' '}
        devuelve la plata en dos días como máximo.
        <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> El de dólares de
        Popular SAFI pedía un mínimo de $100, cobraba 0,75% al año de comisión
        de administración, igual que el promedio de la industria, y rindió 2,50%
        nominal, después de esa comisión, en los 12 meses al 31 de diciembre de
        2025; el promedio fue 2,63%.
        <Cite source={SOURCES.POPULAR_SAFI_INFORME} /> El impuesto lo paga el
        fondo, y usted queda exento sobre esa parte de la ganancia.
        <Cite source={SOURCES.LEY_9635} />
      </p>
      <p>
        Los fondos inmobiliarios compran edificios y reparten las rentas. En
        octubre de 2025 pedían un mínimo de $1 000, o de $5 000 si tenían
        inmuebles fuera del país, y lo que repartían en efectivo equivalía en
        promedio a 3,22% al año al tercer trimestre de 2025.
        <Cite source={SOURCES.EF_INMOBILIARIOS_2025} /> Son{' '}
        <Term term={TERMS.FONDO_CERRADO}>fondos cerrados</Term>: para salir hay
        que vender la participación en la Bolsa Nacional de Valores, por medio
        de un puesto de bolsa, al precio que ofrezca otro inversionista.
        <Cite source={SOURCES.EF_INMOBILIARIOS_2025} /> Con tan poca{' '}
        <Term term={TERMS.LIQUIDEZ}>liquidez</Term>, el precio de bolsa puede
        quedar muy lejos del valor en libros. El fondo inmobiliario no
        diversificado de BCR SAFI compró el Parque Empresarial del Pacífico en
        febrero de 2020 por $70,8 millones; por orden de la SUGEVAL, BCR SAFI se
        lo recompró al fondo y pagó $89,36 millones el 27 de octubre de 2026. El
        valor en libros de cada participación subió de $1 008 a $1 221, y en
        bolsa se siguió negociando a $600.
        <Cite source={SOURCES.NACION_BCR_SAFI_2026} />
      </p>
    </Prose>
    <RealEstateChart />
    <Prose>
      <p>
        Para prestarle al Gobierno sin intermediario está{' '}
        <Term term={TERMS.TESORO_DIRECTO}>Tesoro Directo</Term>. Pide firma
        digital, el formulario «Conozca a su cliente» del Banco Central y una
        cuenta bancaria; el mínimo es de ₡250 000 o $1 000, y los intereses
        pagan la misma retención de 15%.
        <Cite source={SOURCES.HACIENDA_TESORO_DIRECTO} /> Lo invertido no se
        negocia en bolsa, y solo el emisor decide si acepta redimirlo antes del
        vencimiento.
        <Cite source={SOURCES.CENTRAL_DIRECTO_GUIA} /> En agosto de 2026, las
        tasas brutas promedio a plazos de uno a tres años eran de 5,63% en
        colones y de 5,21% en dólares.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} />
      </p>
      <p>
        Para comprar <Term term={TERMS.BONO}>bonos</Term> o acciones en la Bolsa
        Nacional de Valores (BNV) hace falta un{' '}
        <Term term={TERMS.PUESTO_DE_BOLSA}>puesto de bolsa</Term>; la lista de
        la BNV tenía 16 en diciembre de 2026.
        <Cite source={SOURCES.BNV_PUESTOS} /> Según la propia BNV, invertir por
        medio de un puesto apunta a montos de unos $150 000, mientras que un
        fondo se abre desde unos ₡5 000 o $10.
        <Cite source={SOURCES.BNV_FAQ} /> Casi todo lo que se negocia es deuda
        pública: en setiembre de 2026 fue 92,8% del monto negociado, y las
        acciones sumaron unos ₡20 millones en todo el mes.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Cada puesto cobra una
        comisión por compra o venta; esas comisiones fueron 40,6% de los
        ingresos de la industria en 2024.
        <Cite source={SOURCES.EF_PUESTOS_2025} />
      </p>
      <p>
        En 2025 y 2026 aparecieron dos apps de puestos de bolsa que aceptan
        montos pequeños. En julio de 2026, avit, de Mercado de Valores, ofrecía
        fondos de mercado de dinero desde $1 o ₡1, carteras de{' '}
        <Term term={TERMS.ETF}>ETF</Term> internacionales desde $200 y bonos del
        Tesoro de Estados Unidos, y cobraba 1% al año sobre las carteras
        administradas. Órbita, de ARI, armaba una cartera automática desde $10,
        con un ETF del S&amp;P 500 y una parte en el mercado nacional; no
        cobraba comisión por inversión y tenía prevista una suscripción mensual
        sin monto publicado. Para comprar acciones directamente en la Bolsa de
        Nueva York, la misma nota remite a puestos como Acobo o BN Valores.
        <Cite source={SOURCES.EF_APPS_2026_07} />
      </p>
      <p>
        Si usted es asalariado, ya invierte en Costa Rica aunque no lo haya
        escogido. Al <Term term={TERMS.ROP}>ROP</Term> va 4,25% de su salario:
        1% lo pone usted y 3,25% el patrono. Al{' '}
        <Term term={TERMS.FCL}>FCL</Term> va otro 1,5%, también del patrono.
        <Cite source={SOURCES.NACION_ROP_2025} />
        <Cite source={SOURCES.BAC_PENSION_OBLIGATORIA} /> En noviembre de 2025,
        las operadoras cobraban 0,35% al año sobre el saldo del ROP.
        <Cite source={SOURCES.NACION_COMISION_ROP_2025} /> Sobre el saldo del
        FCL cobraban 2% en julio de 2024 (1,97% en la OPC CCSS).
        <Cite source={SOURCES.EF_COMISIONES_PENSIONES_2024} /> En los diez años
        al 31 de enero de 2026, el rendimiento nominal del ROP fue en promedio
        de 8,63% al año, y lo que ganan los fondos de pensiones está exento de
        impuestos.
        <Cite source={SOURCES.POPULAR_PENSIONES_2026_01} />
        <Cite source={SOURCES.LEY_9635} /> La pensión voluntaria recibe aportes
        desde ₡5 000 al mes; en enero de 2026 cobraba 1,50% al año sobre el
        saldo en colones y de 0,80% a 1,00% en dólares.
        <Cite source={SOURCES.TELETICA_PENSION_VOLUNTARIA_2026} />
        <Cite source={SOURCES.POPULAR_PENSIONES_2026_01} />
      </p>
    </Prose>
  </LessonSection>
)
