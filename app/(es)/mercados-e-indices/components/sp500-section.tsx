import { SOURCES } from '@/app/(es)/mercados-e-indices/constants'
import { sp500Facts } from '@/app/(es)/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const Sp500Section = () => {
  const facts = sp500Facts()

  return (
    <LessonSection id='sp500' title='Un comité decide quién entra al S&P 500'>
      <Prose>
        <p>
          Unas 500 empresas grandes de Estados Unidos, de todos los sectores,
          forman el S&amp;P 500. Lo calcula S&amp;P Dow Jones Indices, y la
          lista sale de un comité que escoge entre las empresas que cumplen los
          requisitos.
          <Cite source={SOURCES.SP500_TR} />
        </p>
        <p>
          Los requisitos son públicos. El {facts.minimumCapSince}, S&amp;P fijó
          en {facts.minimumCap} el valor de mercado mínimo para entrar. Revisa
          ese mínimo al inicio de cada trimestre, así que la cifra vigente puede
          ser otra.
          <Cite source={SOURCES.SPDJI_UMBRALES_2025} /> La empresa también debe
          llevar por lo menos {facts.seasoningMonths} meses cotizando, tener
          suficientes acciones en manos del público y haber ganado plata, según
          las normas contables de Estados Unidos, tanto en el último trimestre
          como en la suma de los últimos cuatro.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          La regla de las ganancias y la del tiempo en bolsa dejan fuera a
          empresas enormes que todavía pierden plata o que acaban de empezar a
          cotizar. En 2026 S&amp;P consultó si las relajaba para las salidas a
          bolsa gigantes, y el {facts.rulesConfirmed} comunicó que el S&amp;P
          500 se quedaba como estaba.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          El {facts.asOf} el índice tenía {facts.lines} líneas para 500
          empresas, porque algunas tienen más de una clase de acciones.
          Alphabet, la casa matriz de Google, ocupaba dos puestos entre los diez
          primeros.
          <Cite source={SOURCES.SSGA_SPY} /> El {facts.indexValueAsOf} todas
          juntas valían {facts.indexValue} (millones de millones de dólares).
          <Cite source={SOURCES.SP500_TR} />
        </p>
        <p>
          Ese mismo {facts.asOf}, las diez líneas más grandes pesaban{' '}
          {facts.topTen} en la cartera del fondo SPY, que copia el índice, y el
          sector de tecnología de la información pesaba {facts.tech}.
          <Cite source={SOURCES.SSGA_SPY} /> Tres meses antes, el{' '}
          {facts.concentrationAsOf}, las diez mayores llegaban a{' '}
          {facts.topTenAugust} del índice, las veinte mayores a{' '}
          {facts.topTwentyAugust} y las cincuenta mayores a{' '}
          {facts.topFiftyAugust}.
          <Cite source={SOURCES.SP500_TR} /> Con los pesos de diciembre, quien
          compraba el índice entero ponía más de un tercio de su plata en diez
          líneas.
        </p>
      </Prose>
      <Callout tone='dato' title='Billón y billion son cantidades distintas'>
        <p>
          En español, un billón es un millón de millones. En inglés a esa
          cantidad le dicen <em>trillion</em>, y <em>billion</em> son mil
          millones. Las fichas de los índices y las plataformas escriben en
          inglés: donde dicen <em>trillion</em>, en español es billón.
        </p>
      </Callout>
    </LessonSection>
  )
}
