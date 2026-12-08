import { MissionList } from '@/app/en/simulador/components/mission-list'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const MissionsSection = () => (
  <LessonSection id='misiones' title='Five missions, one rule each'>
    <Prose>
      <p>
        Each mission sets a rule and asks you to keep it for a streak. The first
        four are measured with the journal: the streak counts the latest trades
        in a row that meet the rule, and one that does not meet it sends the
        streak back to zero. Only you can judge the fifth.
      </p>
      <p>
        Tick them off when you complete them. The ticks are saved in this
        browser, and “Start over” leaves them alone, although it does erase the
        journal.
      </p>
    </Prose>
    <MissionList />
    <Prose>
      <p>
        A mission that falls apart halfway also leaves a data point: the journal
        table shows on which trade the rule broke and how much that trade left.
      </p>
    </Prose>
  </LessonSection>
)
