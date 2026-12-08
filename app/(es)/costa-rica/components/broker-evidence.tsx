import { CiteList } from '@/app/(es)/costa-rica/components/cite-list'
import { EVIDENCE_STYLES } from '@/app/(es)/costa-rica/constants'
import { brokerGroups } from '@/app/(es)/costa-rica/utils'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Badge } from '@/components/ui/badge'

export const BrokerEvidence = () => {
  const groups = brokerGroups()

  return (
    <FigureFrame
      kind='Comparación'
      title='Qué dice cada plataforma sobre los residentes de Costa Rica'
      caption='Páginas de cada plataforma leídas el 6 de diciembre de 2026. La lista recoge lo que dice cada sitio sobre quién puede abrir una cuenta y cuánto cobra; no recomienda ninguna, y cada solicitud de cuenta se aprueba o se rechaza por separado.'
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
                        Costos y mínimos.{' '}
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
