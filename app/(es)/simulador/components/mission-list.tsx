'use client'

import { useMissionList } from '@/app/(es)/simulador/hooks/use-mission-list'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const MissionList = () => {
  const missions = useMissionList()

  return (
    <FigureFrame
      kind='Práctica'
      title='Misiones para las próximas sesiones'
      caption={missions.summary}
    >
      <ul className='border-t'>
        {missions.items.map((item) => (
          <li key={item.id} className='border-b last:border-b-0'>
            <label className='flex cursor-pointer gap-3 px-5 py-4'>
              <input
                type='checkbox'
                checked={item.isDone}
                onChange={item.onToggle}
                className='mt-1 size-4 shrink-0 accent-signal'
              />
              <span className='flex min-w-0 flex-col gap-1'>
                <span className='leading-6 font-medium'>{item.title}</span>
                <span className='text-sm leading-6 text-muted-foreground'>
                  {item.detail}
                </span>
                <span className='font-mono text-xs leading-5 text-muted-foreground'>
                  {item.progress}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </FigureFrame>
  )
}
