import { caseStudiesPage } from '../../content/caseStudies'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Container } from '../ui/Container'

export function CaseStudyArchitecture({ study }) {
  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
      <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            {caseStudiesPage.architecture.marker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {caseStudiesPage.architecture.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          {study.arch.map((tier, index) => (
            <article
              key={tier.tier}
              className={`flex flex-col gap-2 rounded border border-outline-variant bg-surface-container-lowest p-5 ${
                index > 1 ? 'hidden md:flex' : ''
              }`}
            >
              <span className="font-mono text-mono-sm uppercase text-primary">{tier.tier}</span>
              <h3 className="font-title text-title-md text-on-surface">{tier.title}</h3>
              <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                {tier.body}
              </p>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <article className="flex flex-col gap-2 rounded border border-outline-variant bg-surface-container-low p-5">
            <span className="font-mono text-mono-sm uppercase text-primary">
              UX & Interface Architecture
            </span>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">{study.ux}</p>
          </article>
          <article className="flex flex-col gap-2 rounded border border-outline-variant bg-surface-container-low p-5">
            <span className="font-mono text-mono-sm uppercase text-primary">
              Security & Compliance Controls
            </span>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {study.security}
            </p>
          </article>
        </div>
      </Container>
    </ScrollReveal>
  )
}
