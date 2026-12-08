import { useAtomValue } from 'jotai'

import { resumeView } from '@/app/en/utils'
import { completedLessonsAtom } from '@/lib/course/atoms'
import { buildNav } from '@/lib/course/utils'

/** The course map for the English home page, with finished lessons marked. */
export const useCourseMap = () => {
  const completed = useAtomValue(completedLessonsAtom)

  return {
    parts: buildNav('/en', completed, 'en'),
    resume: resumeView(completed),
  }
}
