import { useState } from 'react'

import { RESAMPLE_OPTIONS } from '@/app/(es)/backtesting/constants'
import { bootstrapCaption, bootstrapLab } from '@/app/(es)/backtesting/utils'
import { useChoice } from '@/hooks/use-choice'

/** One example record of trades, resampled a thousand times. */
export const useBootstrapLab = () => {
  const mode = useChoice(RESAMPLE_OPTIONS, 'barajar')
  const [story, setStory] = useState(0)
  const view = bootstrapLab(story, mode.value)

  const onStory = () => setStory((current) => current + 1)

  return {
    mode,
    onStory,
    data: view.data,
    series: view.series,
    stats: view.stats,
    reading: view.reading,
    label: view.label,
    caption: bootstrapCaption(),
  }
}
