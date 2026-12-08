import { CourseMap } from '@/app/(es)/components/course-map'
import { GrowthFigure } from '@/app/(es)/components/growth-figure'
import { HomeFacts } from '@/app/(es)/components/home-facts'
import { HomeHero } from '@/app/(es)/components/home-hero'
import { HomePrinciples } from '@/app/(es)/components/home-principles'
import { ReadingPaths } from '@/app/(es)/components/reading-paths'
import { Callout } from '@/components/lesson/callout'
import { countSources, countTerms } from '@/lib/registry/utils'

const HomePage = () => (
  <div className='mx-auto flex max-w-6xl flex-col gap-16 pb-8'>
    <div className='flex flex-col gap-8'>
      <HomeHero />
      <HomeFacts sourceCount={countSources()} termCount={countTerms()} />
      <Callout tone='dato' title='Material educativo'>
        <p>
          Este curso no es asesoría financiera, legal ni tributaria. Toda
          inversión puede perder valor, y los rendimientos pasados no garantizan
          los futuros.
        </p>
      </Callout>
    </div>
    <GrowthFigure />
    <CourseMap />
    <ReadingPaths />
    <HomePrinciples />
  </div>
)

export default HomePage
