import { useState } from 'react'

import { ORDER_FIELDS, ORDER_TYPES } from '@/app/(es)/estrategias/constants'
import type { OrderStep } from '@/app/(es)/estrategias/types'
import { orderCaption, orderView } from '@/app/(es)/estrategias/utils'
import { useChoice } from '@/hooks/use-choice'
import { useSliderFields } from '@/hooks/use-slider-fields'

/**
 * An order on a short tape, revealed one session at a time. The step belongs
 * to the order type, so picking another type starts the replay over.
 */
export const useOrderSimulator = () => {
  const type = useChoice(ORDER_TYPES, 'stop')
  const { values, fields } = useSliderFields(ORDER_FIELDS)
  const [step, setStep] = useState<OrderStep>({ type: 'stop', revealed: 0 })
  const revealed = step.type === type.value ? step.revealed : 0
  const view = orderView(type.value, values, revealed)

  const onStep = () =>
    setStep({ type: type.value, revealed: Math.min(revealed + 1, view.total) })

  const onFinish = () => setStep({ type: type.value, revealed: view.total })

  const onRestart = () => setStep({ type: type.value, revealed: 0 })

  return {
    type,
    fields: fields.filter((field) => view.fieldIds.includes(field.id)),
    summary: view.summary,
    scenario: view.scenario,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    progress: view.progress,
    caption: orderCaption(),
    canStep: revealed < view.total,
    canRestart: revealed > 0,
    onStep,
    onFinish,
    onRestart,
  }
}
