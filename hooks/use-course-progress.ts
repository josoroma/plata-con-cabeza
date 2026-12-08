import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import { completedLessonsAtom } from '@/lib/course/atoms'
import { progressLabel, progressOf } from '@/lib/course/utils'
import { uiText } from '@/lib/i18n/utils'

export const useCourseProgress = () => {
  const completed = useAtomValue(completedLessonsAtom)
  const locale = useLocale()

  return {
    label: progressLabel(completed, locale),
    ariaLabel: uiText(locale).courseProgress,
    width: Math.round(progressOf(completed).share * 100),
  }
}
