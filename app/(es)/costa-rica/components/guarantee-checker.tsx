'use client'

import { LabSliders } from '@/app/(es)/costa-rica/components/lab-sliders'
import { SOURCES } from '@/app/(es)/costa-rica/constants'
import { useGuaranteeChecker } from '@/app/(es)/costa-rica/hooks/use-guarantee-checker'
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
      kind='Laboratorio'
      title='Cuánto de su depósito queda cubierto'
      caption={
        <>
          Ilustración de la regla, no un cálculo oficial. El FGD cubre hasta
          ₡6 000 000 de principal por persona y por entidad, sin intereses, y
          antes de pagar rebaja lo que usted le deba a la entidad.
          <Cite source={SOURCES.BCCR_FGD} />
          <Cite source={SOURCES.EF_FGD_2024} /> «Sin cobertura» es el caso del
          capital social de una cooperativa o de la plata entregada a una
          empresa que no puede captar ahorro. La recuperación del excedente es
          un supuesto: en 2024, quienes pasaban el tope recuperaron 63,44% en
          Coopeservidores y 48,97% en el primer pago de Desyfin.
          <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES_2025} />
          <Cite source={SOURCES.EF_DESYFIN_2025} /> El cálculo no muestra la
          espera, que en esos dos casos fue de meses aun para la parte cubierta.
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Dónde está el depósito'
          options={kind.options}
          value={kind.value}
          onChange={kind.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <DonutChart
        label='Gráfico de anillo: cómo se reparte el depósito entre la parte que cubre el FGD, la que respalda el Estado, la que se recupera en la liquidación y la que se pierde'
        slices={slices}
        format='colones'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
