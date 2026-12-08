'use client'

import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import { useThemeToggle } from '@/hooks/use-theme-toggle'
import { useUiText } from '@/hooks/use-ui-text'

export const ThemeToggle = () => {
  const { onToggle } = useThemeToggle()
  const text = useUiText()

  return (
    <Button
      variant='outline'
      size='icon-sm'
      aria-label={text.switchTheme}
      onClick={onToggle}
    >
      <HugeiconsIcon
        icon={Sun03Icon}
        strokeWidth={2}
        className='hidden dark:block'
      />
      <HugeiconsIcon
        icon={Moon02Icon}
        strokeWidth={2}
        className='dark:hidden'
      />
    </Button>
  )
}
