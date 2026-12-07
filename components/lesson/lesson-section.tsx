import type { LessonSectionProps } from '@/lib/course/types'

export const LessonSection = ({
  id,
  title,
  eyebrow,
  children,
}: LessonSectionProps) => (
  <section
    id={id}
    data-section
    aria-labelledby={`${id}-titulo`}
    className='scroll-mt-20 border-t py-14'
  >
    <header className='mb-6 max-w-[68ch]'>
      {eyebrow && (
        <p className='mb-2 font-mono text-xs tracking-widest text-muted-foreground uppercase'>
          {eyebrow}
        </p>
      )}
      <h2
        id={`${id}-titulo`}
        className='font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl'
      >
        {title}
      </h2>
    </header>
    <div className='flex flex-col gap-8'>{children}</div>
  </section>
)
