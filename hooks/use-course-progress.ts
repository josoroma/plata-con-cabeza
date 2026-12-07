import { useAtomValue } from 'jotai'

import { completedLessonsAtom } from '@/lib/course/atoms'
import { progressLabel, progressOf } from '@/lib/course/utils'

export const useCourseProgress = () => {
  const completed = useAtomValue(completedLessonsAtom)

  return {
    label: progressLabel(completed),
    width: Math.round(progressOf(completed).share * 100),
  }
}
