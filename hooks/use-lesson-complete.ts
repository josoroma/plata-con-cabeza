import { useAtom } from 'jotai'

import { completedLessonsAtom } from '@/lib/course/atoms'
import { toggleSlug } from '@/lib/course/utils'

export const useLessonComplete = (slug: string) => {
  const [completed, setCompleted] = useAtom(completedLessonsAtom)

  const onToggle = () => setCompleted((current) => toggleSlug(current, slug))

  return { isDone: completed.includes(slug), onToggle }
}
