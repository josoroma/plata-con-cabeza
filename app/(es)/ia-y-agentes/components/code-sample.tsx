import type { CodeSampleProps } from '@/app/(es)/ia-y-agentes/types'

/** One example file: its path on top, then its text, scrolling sideways. */
export const CodeSample = ({ path, code }: CodeSampleProps) => (
  <div className='overflow-hidden rounded-2xl bg-muted/50 ring-1 ring-foreground/10'>
    <p className='border-b px-4 py-2 font-mono text-xs text-muted-foreground'>
      {path}
    </p>
    <pre
      tabIndex={0}
      translate='no'
      aria-label={`Contenido de ${path}`}
      className='overflow-x-auto px-4 py-3 font-mono text-xs leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring'
    >
      <code>{code}</code>
    </pre>
  </div>
)
