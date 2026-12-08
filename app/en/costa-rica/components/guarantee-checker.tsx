'use client'

import { LabSliders } from '@/app/en/costa-rica/components/lab-sliders'
import { SOURCES } from '@/app/en/costa-rica/constants'
import { useGuaranteeChecker } from '@/app/en/costa-rica/hooks/use-guarantee-checker'
import { DonutChart } from '@/components/charts/donut-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const GuaranteeChecker = () => {
  const { fields, kind, onReset, slices, stats, reading } =
    useGuaranteeChecker()

  return (
    <FigureFrame
      kind='Lab'
      title='How much of your deposit is covered'
      caption={
        <>
          An illustration of the rule, not an official calculation. The FGD
          covers up to ₡6,000,000 of principal per person per institution,
          without interest, and before paying it deducts anything you owe the
          institution.
          <Cite source={SOURCES.BCCR_FGD} />
          <Cite source={SOURCES.EF_FGD_2024} /> “No coverage” is the case of a
          cooperative’s member share capital, or of money handed to a company
          that is not allowed to take savings. The recovery of the excess is an
          assumption: in 2024, those above the cap recovered 63.44% at
          Coopeservidores and 48.97% in Desyfin’s first payment.
          <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES_2025} />
          <Cite source={SOURCES.EF_DESYFIN_2025} /> The calculation does not
          show the wait, which in those two cases took months even for the
          covered part.
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Where the deposit is'
          options={kind.options}
          value={kind.value}
          onChange={kind.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <DonutChart
        label='Ring chart: how the deposit splits into the part the FGD covers, the part the State backs, the part recovered in the liquidation and the part lost'
        slices={slices}
        format='colones'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
