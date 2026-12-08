import { CourseMap } from '@/app/en/components/course-map'
import { GrowthFigure } from '@/app/en/components/growth-figure'
import { HomeFacts } from '@/app/en/components/home-facts'
import { HomeHero } from '@/app/en/components/home-hero'
import { HomePrinciples } from '@/app/en/components/home-principles'
import { ReadingPaths } from '@/app/en/components/reading-paths'
import { Callout } from '@/components/lesson/callout'
import { countSources, countTerms } from '@/lib/registry/utils'

const EnglishHomePage = () => (
  <div className='mx-auto flex max-w-6xl flex-col gap-16 pb-8'>
    <div className='flex flex-col gap-8'>
      <HomeHero />
      <HomeFacts
        sourceCount={countSources('en')}
        termCount={countTerms('en')}
      />
      <Callout tone='dato' title='Educational material'>
        <p>
          This course is not financial, legal or tax advice. Any investment can
          lose value, and past returns do not guarantee future ones.
        </p>
      </Callout>
    </div>
    <GrowthFigure />
    <CourseMap />
    <ReadingPaths />
    <HomePrinciples />
  </div>
)

export default EnglishHomePage
