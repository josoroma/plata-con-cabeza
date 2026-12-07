import { useAtomValue } from 'jotai'
import { usePathname } from 'next/navigation'

import { completedLessonsAtom } from '@/lib/course/atoms'
import { buildNav, buildReferences } from '@/lib/course/utils'

/** The course map, with the current route and finished lessons marked. */
export const useCourseNav = () => {
  const pathname = usePathname()
  const completed = useAtomValue(completedLessonsAtom)

  return {
    parts: buildNav(pathname, completed),
    references: buildReferences(pathname),
  }
}
