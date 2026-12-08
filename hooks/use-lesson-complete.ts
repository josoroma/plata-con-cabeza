import { useAtom } from 'jotai'

import { useUiText } from '@/hooks/use-ui-text'
import { completedLessonsAtom } from '@/lib/course/atoms'
import { toggleSlug } from '@/lib/course/utils'

export const useLessonComplete = (slug: string) => {
  const [completed, setCompleted] = useAtom(completedLessonsAtom)
  const text = useUiText()

  const onToggle = () => setCompleted((current) => toggleSlug(current, slug))

  const isDone = completed.includes(slug)

  return {
    isDone,
    label: isDone ? text.lessonDone : text.markDone,
    note: text.progressNote,
    onToggle,
  }
}
