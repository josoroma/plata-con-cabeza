import { IndexComparison } from '@/app/(es)/mercados-e-indices/components/index-comparison'
import { SOURCES, TERMS } from '@/app/(es)/mercados-e-indices/constants'
import { nasdaqFacts } from '@/app/(es)/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const NasdaqSection = () => {
  const facts = nasdaqFacts()

  return (
    <LessonSection id='nasdaq100' title='El Nasdaq-100 deja fuera a los bancos'>
      <Prose>
        <p>
          Cien de las mayores empresas no financieras que tienen su cotización
          principal en la bolsa Nasdaq forman el Nasdaq-100. Las financieras,
          como bancos y aseguradoras, van en un índice aparte. Tampoco entra una
          empresa que cotice en la Bolsa de Nueva York, por grande que sea.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
        </p>
        <p>
          El nombre no dice nada de tecnología y la lista no se limita a ella:
          el {facts.asOf}, Walmart estaba entre las diez mayores posiciones y
          Costco ocupaba el puesto {facts.costcoRank}. Aun así, la mayoría de
          las quince posiciones más grandes eran empresas de tecnología, chips e
          internet.
          <Cite source={SOURCES.STOCKANALYSIS_QQQ_CARTERA} />
        </p>
        <p>
          Los pesos siguen la capitalización, con una modificación: el índice
          pone topes a las empresas más grandes para que ninguna pese demasiado,
          y ajusta los pesos cada trimestre. La lista de empresas se rehace una
          vez al año, en diciembre.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.WEBULL_NASDAQ100} /> Cuando la concentración
          rebasa los límites puede haber un rebalanceo especial, como el del{' '}
          {facts.specialRebalance}.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
        </p>
        <p>
          Desde el {facts.fastEntrySince} rige una regla de entrada rápida. Una
          empresa recién llegada a la bolsa cuyo valor la pondría entre las{' '}
          {facts.fastEntryRank} mayores del índice puede entrar en un plazo de{' '}
          {facts.fastEntryTradingDays} jornadas de negociación; antes la espera
          rondaba los tres meses.
          <Cite source={SOURCES.YAHOO_ENTRADA_RAPIDA} /> SpaceX entró así el{' '}
          {facts.spacexEntry}, con un valor de mercado cercano a{' '}
          {facts.spacexValue} y un peso inicial de alrededor de{' '}
          {facts.spacexStartWeight}, porque el índice cuenta solo las acciones
          que circulan entre el público.
          <Cite source={SOURCES.FOOL_SPACEX} /> S&amp;P decidió no adoptar una
          regla parecida para el S&amp;P 500.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          Con cien empresas y sin el sector financiero, el peso se concentra
          más. Las diez mayores posiciones sumaban {facts.topTen} el{' '}
          {facts.asOf}, {facts.topTenGap} puntos porcentuales más que las del
          S&amp;P 500 un día antes ({facts.sp500TopTen}).
          <Cite source={SOURCES.STOCKANALYSIS_QQQ_CARTERA} />
          <Cite source={SOURCES.SSGA_SPY} /> Entre {facts.period} también se
          movió más: la <Term term={TERMS.DESVIACION}>desviación estándar</Term>{' '}
          de sus rendimientos anuales fue de {facts.deviation}, contra{' '}
          {facts.sp500Deviation} la del S&amp;P 500. El cálculo usa los
          rendimientos por año calendario, y la serie del Nasdaq-100 mide solo
          el precio, sin dividendos.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.SP500_TR} />
        </p>
      </Prose>
      <IndexComparison />
    </LessonSection>
  )
}
