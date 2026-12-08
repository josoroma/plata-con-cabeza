import { useAtomValue } from 'jotai'
import { usePathname } from 'next/navigation'

import { useLocale } from '@/hooks/use-locale'
import { completedLessonsAtom } from '@/lib/course/atoms'
import { buildNav, buildReferences } from '@/lib/course/utils'
import { uiText } from '@/lib/i18n/utils'

/** The course map, with the current route and finished lessons marked. */
export const useCourseNav = () => {
  const pathname = usePathname()
  const completed = useAtomValue(completedLessonsAtom)
  const locale = useLocale()

  return {
    parts: buildNav(pathname, completed, locale),
    references: buildReferences(pathname, locale),
    text: uiText(locale),
  }
}
