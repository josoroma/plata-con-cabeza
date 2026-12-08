'use client'

import { Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Brand } from '@/components/layout/brand'
import { CourseNav } from '@/components/layout/course-nav'
import { CourseProgress } from '@/components/layout/course-progress'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useLocale } from '@/hooks/use-locale'
import { useMobileNav } from '@/hooks/use-mobile-nav'
import { useUiText } from '@/hooks/use-ui-text'

export const MobileBar = () => {
  const { isOpen, onOpenChange, onNavigate } = useMobileNav()
  const locale = useLocale()
  const text = useUiText()

  return (
    <div className='sticky top-0 z-40 flex items-center justify-between gap-3 border-b bg-background/85 px-4 py-2.5 backdrop-blur lg:hidden'>
      <Brand locale={locale} />
      <div className='flex items-center gap-2'>
        <LanguageSwitch />
        <ThemeToggle />
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
          <SheetTrigger
            render={
              <Button
                variant='outline'
                size='icon-sm'
                aria-label={text.openIndex}
              />
            }
          >
            <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
          </SheetTrigger>
          <SheetContent side='left' className='w-80 max-w-[85vw]'>
            <SheetHeader className='pb-2'>
              <SheetTitle>{text.indexTitle}</SheetTitle>
              <SheetDescription>{text.indexDescription}</SheetDescription>
            </SheetHeader>
            <div className='px-5 pb-4'>
              <CourseProgress />
            </div>
            <div className='min-h-0 flex-1 overflow-y-auto px-3 pb-4'>
              <CourseNav onNavigate={onNavigate} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
