import { CourseSidebar } from '@/components/layout/course-sidebar'
import { MobileBar } from '@/components/layout/mobile-bar'
import { SiteFooter } from '@/components/layout/site-footer'
import type { ShellProps } from '@/lib/course/types'

export const CourseShell = ({ locale, children }: ShellProps) => (
  <div className='mx-auto flex w-full max-w-[1680px]'>
    <CourseSidebar locale={locale} />
    <div className='min-w-0 flex-1'>
      <MobileBar />
      <main id='contenido' className='px-5 sm:px-8 lg:px-12 xl:px-16'>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  </div>
)
