import { designOutcome } from '@/app/(es)/ia-y-agentes/utils'
import { DESIGN_OPTIONS, FEED_OPTIONS } from '@/app/en/ia-y-agentes/constants'
import { designById, headlineViews } from '@/app/en/ia-y-agentes/utils'
import { useChoice } from '@/hooks/use-choice'

/** A design and a point of view in; what the planted headline makes happen out. */
export const useInjectionDemo = () => {
  const design = useChoice(DESIGN_OPTIONS, 'todo-en-uno')
  const feed = useChoice(FEED_OPTIONS, 'agente')
  const current = designById(design.value)

  return {
    design,
    feed,
    headlines: headlineViews(feed.value),
    steps: current.steps,
    outcome: designOutcome(current),
    stats: current.stats,
    reading: current.reading,
  }
}
