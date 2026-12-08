'use client'

import { useSectionToc } from '@/hooks/use-section-toc'
import { useUiText } from '@/hooks/use-ui-text'
import type { SectionTocProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

/** "On this page" rail for wide screens. */
export const SectionToc = ({ sections }: SectionTocProps) => {
  const { links } = useSectionToc(sections)
  const text = useUiText()

  return (
    <aside className='sticky top-0 hidden h-svh w-52 shrink-0 overflow-y-auto py-16 xl:block'>
      <p className='mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
        {text.onThisPage}
      </p>
      <ul className='flex flex-col gap-1 border-l text-sm'>
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-current={link.isActive ? 'location' : undefined}
              className={cn(
                '-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground transition-colors hover:text-foreground',
                link.isActive && 'border-signal font-medium text-foreground',
              )}
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
