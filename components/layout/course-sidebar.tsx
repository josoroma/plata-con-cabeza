import { Brand } from '@/components/layout/brand'
import { CourseNav } from '@/components/layout/course-nav'
import { CourseProgress } from '@/components/layout/course-progress'
import { JosoromaLogo } from '@/components/layout/josoroma-logo'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import type { LocaleOnlyProps } from '@/lib/course/types'
import { uiText } from '@/lib/i18n/utils'

export const CourseSidebar = ({ locale }: LocaleOnlyProps) => (
  <aside className='sticky top-0 hidden h-svh w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex'>
    <div className='flex items-center justify-between gap-3 px-5 pt-5 pb-4'>
      <Brand locale={locale} />
      <div className='flex items-center gap-2'>
        <LanguageSwitch />
        <ThemeToggle />
      </div>
    </div>
    <div className='px-5 pb-4'>
      <CourseProgress />
    </div>
    <div className='min-h-0 flex-1 overflow-y-auto px-2 pb-6'>
      <CourseNav />
    </div>
    <div className='flex items-center gap-2 border-t border-sidebar-border px-5 py-4 text-xs text-muted-foreground'>
      <span>{uiText(locale).madeBy}</span>
      <JosoromaLogo className='w-24' />
    </div>
  </aside>
)
