import { caseStudiesPage } from '../../content/caseStudies'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Container } from '../ui/Container'

export function CaseStudyProblems({ study }) {
  return (
    <ScrollReveal
      as="section"
      className="border-b border-outline-variant bg-surface-container-low"
    >
      <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            {caseStudiesPage.problems.marker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {caseStudiesPage.problems.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
          {study.problems.map((problem, index) => (
            <article
              key={problem.title}
              className={`flex flex-col gap-2 rounded border border-outline-variant bg-surface-container-lowest p-5 ${
                index > 1 ? 'hidden md:flex' : ''
              }`}
            >
              <h3 className="font-title text-title-md text-on-surface">{problem.title}</h3>
              <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                {problem.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
