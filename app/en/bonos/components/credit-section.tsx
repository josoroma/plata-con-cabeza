import { RatingLadder } from '@/app/en/bonos/components/rating-ladder'
import { SOURCES, TERMS } from '@/app/en/bonos/constants'
import { creditFacts } from '@/app/en/bonos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CreditSection = () => {
  const facts = creditFacts()

  return (
    <LessonSection
      id='credito'
      title='The rating estimates whether you will be paid'
    >
      <Prose>
        <p>
          <Term term={TERMS.RIESGO_DE_CREDITO}>Credit risk</Term> is the chance
          that the issuer does not pay, pays late or pays less than agreed.
          Three agencies, S&amp;P, Moody’s and Fitch, sum it up on a scale of
          letters that runs from AAA, the highest grade, to D, default. From
          BBB- up (Baa3 on Moody’s scale) is{' '}
          <Term term={TERMS.GRADO_DE_INVERSION}>investment grade</Term>; below
          it is speculative grade, also called high yield.
          <Cite source={SOURCES.WIKIPEDIA_RATINGS} />
        </p>
        <p>
          More risk is paid for with a higher rate. As of December 3, 2026,
          investment-grade US corporate bonds paid on average {facts.igSpread}{' '}
          more than Treasury bonds of similar maturity, and speculative-grade
          ones {facts.hySpread} more.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} /> That extra is the{' '}
          <Term term={TERMS.DIFERENCIAL}>credit spread</Term>, and it widens
          when investors get scared: in the tariff shock, on April 8, 2025, the
          speculative-grade spread reached {facts.hyApril2025}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
        </p>
      </Prose>
      <RatingLadder />
      <Prose>
        <p>
          Costa Rica is at speculative grade with all three agencies. Fitch
          raised its rating to {facts.fitch} on {facts.fitchSince}, one notch
          below investment grade.
          <Cite source={SOURCES.OBSERVADOR_FITCH} /> S&amp;P has had it at{' '}
          {facts.sp} since {facts.spSince}
          <Cite source={SOURCES.OBSERVADOR_SP} /> and affirmed it in July 2026;
          <Cite source={SOURCES.DELFINO_SP_2026} /> Moody’s, at {facts.moodys}{' '}
          since {facts.moodysSince}.
          <Cite source={SOURCES.OBSERVADOR_MOODYS} /> Those two are two notches
          away. The country had investment grade with Moody’s from September
          2010 to September 2014, and in 2020 Fitch had it at B.
          <Cite source={SOURCES.FINANCIERO_GRADO_INVERSION} /> In December 2018,
          in the middle of a fiscal crisis, S&amp;P had cut it to B+.
          <Cite source={SOURCES.TC_DELFINO_2018} />
        </p>
        <p>
          For a Costa Rican saver, that has a practical consequence: government
          bonds, which feel like the safest thing here, are speculative grade on
          the international scale. A dollar emerging-market bond fund such as
          EMB had, as of December 3, 2026, {facts.embBB} of its portfolio in BB
          bonds, Costa Rica’s category, a yield to maturity of {facts.embYield}{' '}
          and a duration of {facts.embDuration}. A Treasury bond fund of similar
          duration, IEF ({facts.iefDuration}), yielded {facts.iefYield}.
          <Cite source={SOURCES.ISHARES_EMB} />
          <Cite source={SOURCES.ISHARES_IEF} />
        </p>
        <p>
          In a CDP, the credit risk is that of the entity. The{' '}
          <Term term={TERMS.FGD}>Fondo de Garantía de Depósitos</Term> (FGD,
          Costa Rica’s deposit guarantee fund) covers up to {facts.fgdCap} of
          principal, without the interest, per person at each bank, finance
          company or savings and credit cooperative that contributes to it;
          mutual housing associations are left out.
          <Cite source={SOURCES.BCCR_FGD} /> State-owned banks also carry the
          state’s guarantee.
          <Cite source={SOURCES.FGD_EL_FINANCIERO_2024} /> Rates also vary by
          entity: at the end of July 2026, the average net rate on colón CDPs
          was {facts.coopRate} at cooperatives and {facts.bankRate} at banks.
          <Cite source={SOURCES.CDP_EL_FINANCIERO} />
        </p>
        <p>
          In 2024 two supervised entities failed. At Coopeservidores,{' '}
          {facts.coopeCovered} of the clients had less than {facts.fgdCap} and
          got everything back; those who had more recovered{' '}
          {facts.coopeRecovered} of what exceeded the cap.
          <Cite source={SOURCES.COOPESERVIDORES_2025} /> The intervention was on
          May 13, 2024, and the payments to those with up to {facts.fgdCap}{' '}
          began on August 28; the members’ share capital had no coverage.
          <Cite source={SOURCES.COOPESERVIDORES_2024} /> At Desyfin, those above
          the cap received {facts.desyfinPaid} of the excess in the first
          payment.
          <Cite source={SOURCES.DESYFIN} />
        </p>
      </Prose>
    </LessonSection>
  )
}
