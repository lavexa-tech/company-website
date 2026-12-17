import { caseStudiesPage } from '../../content/caseStudies'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Container } from '../ui/Container'
import { Tag } from '../ui/Tag'

export function CaseStudyImplementation({ study }) {
  return (
    <ScrollReveal
      as="section"
      className="border-b border-outline-variant bg-surface-container-low"
    >
      <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            {caseStudiesPage.implementation.marker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {caseStudiesPage.implementation.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          {study.modules.map((module, index) => (
            <article
              key={module.title}
              className={`flex flex-col gap-2 rounded border border-outline-variant bg-surface-container-lowest p-5 ${
                index > 1 ? 'hidden md:flex' : ''
              }`}
            >
              <h3 className="font-title text-title-md text-on-surface">{module.title}</h3>
              <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                {module.body}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded border border-outline-variant bg-surface-container-lowest p-5">
          <span className="font-mono text-mono-sm uppercase text-on-surface">
            Production Tech Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      </Container>
    </ScrollReveal>
  )
}
