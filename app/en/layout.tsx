import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import '@/app/globals.css'
import { CourseShell } from '@/components/layout/course-shell'
import { Providers } from '@/components/layout/providers'
import { COURSE_DESCRIPTION_EN, COURSE_TITLE } from '@/lib/course/constants'
import type { ChildrenProps } from '@/lib/course/types'
import { HTML_LANG } from '@/lib/i18n/constants'
import { cn } from '@/lib/utils'

const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: { default: COURSE_TITLE, template: `%s · ${COURSE_TITLE}` },
  description: COURSE_DESCRIPTION_EN,
}

const EnglishLayout = ({ children }: ChildrenProps) => (
  <html
    lang={HTML_LANG.en}
    suppressHydrationWarning
    className={cn(
      'font-sans antialiased',
      fontSans.variable,
      fontMono.variable,
    )}
  >
    <body>
      <Providers>
        <CourseShell locale='en'>{children}</CourseShell>
      </Providers>
    </body>
  </html>
)

export default EnglishLayout
