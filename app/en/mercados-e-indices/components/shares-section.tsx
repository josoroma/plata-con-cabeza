import { SOURCES, TERMS } from '@/app/en/mercados-e-indices/constants'
import { localMarketFacts } from '@/app/en/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SharesSection = () => {
  const local = localMarketFacts()

  return (
    <LessonSection id='acciones' title='A share is a piece of a company'>
      <Prose>
        <p>
          Large companies divide their ownership into millions of equal parts so
          they can sell them. Each part is a{' '}
          <Term term={TERMS.ACCION}>share</Term>, and its owner takes on the
          fortunes of the company. If profits grow, the share is usually worth
          more, and the company can pay out part of them as{' '}
          <Term term={TERMS.DIVIDENDO}>dividends</Term>. If the business goes
          badly, the share is worth less, and in a bankruptcy it can end up at
          zero. Unlike someone who lends money through a bond or a certificate
          of deposit, a shareholder has no one promising to give back what they
          put in.
        </p>
        <p>
          The <Term term={TERMS.BOLSA}>stock exchange</Term> is the market where
          those parts change hands. A company sells shares to the public for the
          first time in an{' '}
          <Term term={TERMS.OFERTA_PUBLICA_INICIAL}>
            initial public offering
          </Term>{' '}
          (IPO) and raises capital that way. From then on the shares trade
          between investors, and the company receives no money from those sales.
          The price at any moment is the last one at which a buyer and a seller
          agreed.
        </p>
        <p>
          The price of a share multiplied by the number of shares gives the{' '}
          <Term term={TERMS.CAPITALIZACION}>market capitalisation</Term>, the
          value the market puts on the whole company. That is the number used to
          compare the size of companies. The price of a single share says
          little: a company with $50 shares can be worth more than another with
          $500 shares if it has many more shares outstanding.
        </p>
      </Prose>
      <Callout tone='tico' title='Shares barely trade on the local exchange'>
        <p>
          The Bolsa Nacional de Valores (Costa Rica’s national stock exchange)
          is mostly a debt market. In {local.month}, {local.total} changed hands
          there, and {local.publicShare} of it was public-sector securities.
          Shares added up to about {local.equity} for the whole month: close to{' '}
          {local.equityPerHundredThousand} for every {local.hundredThousand}{' '}
          traded.
          <Cite source={SOURCES.BCCR_IMCE_OCT_2026} />
        </p>
        <p>
          With so little share trading in the country, anyone who wants to own
          large companies looks for them on exchanges in other countries, in
          dollars or another currency. For someone who earns and spends in
          colones (Costa Rica’s currency), the exchange rate becomes part of the
          result: an index can rise in dollars and, converted to colones, return
          less or more, depending on how the exchange rate moved.
        </p>
      </Callout>
    </LessonSection>
  )
}
