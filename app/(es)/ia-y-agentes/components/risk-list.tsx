import { RISK_STYLES } from '@/app/(es)/ia-y-agentes/constants'
import type { RiskListProps } from '@/app/(es)/ia-y-agentes/types'
import { cn } from '@/lib/utils'

/** Lines of a risk reading, each boxed in the colour of how serious it is. */
export const RiskList = ({ items }: RiskListProps) => (
  <ul className='flex flex-col gap-2'>
    {items.map((item) => (
      <li
        key={item.id}
        className={cn(
          'rounded-2xl border px-4 py-3 text-sm leading-6',
          RISK_STYLES[item.tone].box,
        )}
      >
        <p
          className={cn(
            'font-mono text-[11px] tracking-widest uppercase',
            RISK_STYLES[item.tone].label,
          )}
        >
          {RISK_STYLES[item.tone].name}
        </p>
        <p className='text-foreground/90'>{item.text}</p>
      </li>
    ))}
  </ul>
)
