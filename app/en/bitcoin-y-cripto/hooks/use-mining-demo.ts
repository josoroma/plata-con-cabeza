import { useState } from 'react'

import {
  MINING_START,
  PREVIOUS_HASH,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { splitHash } from '@/app/(es)/bitcoin-y-cripto/utils'
import {
  MINING_FIELDS,
  MINING_PAYLOADS,
} from '@/app/en/bitcoin-y-cripto/constants'
import {
  hashBlock,
  mine,
  miningReading,
  miningStats,
  payloadText,
} from '@/app/en/bitcoin-y-cripto/utils'
import { useSliderFields } from '@/hooks/use-slider-fields'

/** A toy block the reader mines by trying nonces against a real SHA-256. */
export const useMiningDemo = () => {
  const { values, fields } = useSliderFields(MINING_FIELDS)
  const [state, setState] = useState(MINING_START)

  const hash = splitHash(
    hashBlock(state.payload, state.nonce),
    values.difficulty,
  )

  const onPayload = (next: string[]) => {
    const picked = MINING_PAYLOADS.find((item) => item.value === next[0])
    if (picked) setState({ ...state, payload: picked.value, attempts: 0 })
  }

  const onTry = () =>
    setState({
      ...state,
      nonce: state.nonce + 1,
      attempts: state.attempts + 1,
    })

  const onMine = () => {
    const result = mine(state.payload, values.difficulty, state.nonce)
    setState({
      ...state,
      nonce: result.nonce,
      attempts: state.attempts + result.attempts,
    })
  }

  const onReset = () => setState(MINING_START)

  return {
    fields,
    payloads: MINING_PAYLOADS,
    payload: state.payload,
    lines: [
      { id: 'previous', label: 'Previous block', text: PREVIOUS_HASH },
      { id: 'payload', label: 'Contents', text: payloadText(state.payload) },
      { id: 'nonce', label: 'Nonce', text: String(state.nonce) },
    ],
    hash,
    stats: miningStats(
      state.nonce,
      state.attempts,
      values.difficulty,
      hash.isValid,
    ),
    reading: miningReading(hash.isValid, values.difficulty),
    onPayload,
    onTry,
    onMine,
    onReset,
  }
}
