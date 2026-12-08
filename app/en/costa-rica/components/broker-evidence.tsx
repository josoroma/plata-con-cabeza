import { EVIDENCE_STYLES } from '@/app/(es)/costa-rica/constants'
import { CiteList } from '@/app/en/costa-rica/components/cite-list'
import { brokerGroups } from '@/app/en/costa-rica/utils'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Badge } from '@/components/ui/badge'

export const BrokerEvidence = () => {
  const groups = brokerGroups()

  return (
    <FigureFrame
      kind='Comparison'
      title='What each platform says about residents of Costa Rica'
      caption='Each platform’s pages, read on December 6, 2026. The list records what each site says about who can open an account and what it charges; it recommends none of them, and each account application is approved or rejected on its own.'
    >
      <div className='flex flex-col divide-y border-t'>
        {groups.map((group) => (
          <div key={group.id} className='flex flex-col gap-3 px-5 py-4'>
            <div className='flex flex-wrap items-center gap-2'>
              <Badge className={EVIDENCE_STYLES[group.id]}>{group.label}</Badge>
              <p className='text-xs text-muted-foreground'>
                {group.description}
              </p>
            </div>
            <ul className='flex flex-col gap-4 text-sm leading-6'>
              {group.entries.map((entry) => (
                <li key={entry.id} className='flex flex-col gap-1'>
                  <p className='font-medium'>{entry.name}</p>
                  <p className='text-muted-foreground'>{entry.basis}</p>
                  {entry.terms && (
                    <p className='text-muted-foreground'>
                      <span className='font-medium text-foreground'>
                        Costs and minimums.{' '}
                      </span>
                      {entry.terms}
                    </p>
                  )}
                  <CiteList sources={entry.sources} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FigureFrame>
  )
}
