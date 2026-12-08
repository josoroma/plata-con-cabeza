import type { ReturnsNoteProps } from '@/app/(es)/portafolio/types'
import { Cite } from '@/components/lesson/cite'

/** Caption for figures built on the yearly returns table. */
export const ReturnsNote = ({ children, sources }: ReturnsNoteProps) => (
  <>
    {children} Rendimientos en dólares por año calendario, antes de costos e
    impuestos. Describen el pasado y no anticipan resultados futuros.
    {sources.map((source) => (
      <Cite key={source.id} source={source} />
    ))}
  </>
)
