'use client'

import { useLanguageSwitch } from '@/hooks/use-language-switch'
import { withBasePath } from '@/lib/site/utils'
import { cn } from '@/lib/utils'

/**
 * ES | EN. Plain links: each edition has its own root layout, so switching
 * is a full page load either way.
 */
export const LanguageSwitch = () => {
  const { links, label } = useLanguageSwitch()

  return (
    <nav
      aria-label={label}
      className='flex h-7 items-center rounded-full p-0.5 ring-1 ring-foreground/10'
    >
      {links.map((link) => (
        <a
          key={link.locale}
          href={withBasePath(link.href)}
          hrefLang={link.locale}
          lang={link.locale}
          title={link.name}
          aria-current={link.isActive ? 'true' : undefined}
          className={cn(
            'rounded-full px-2 py-0.5 font-mono text-[11px] tracking-wider text-muted-foreground transition-colors hover:text-foreground',
            link.isActive && 'bg-foreground/10 font-medium text-foreground',
          )}
        >
          {link.short}
        </a>
      ))}
    </nav>
  )
}
