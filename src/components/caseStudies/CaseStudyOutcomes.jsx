import { caseStudiesPage, caseStudyOrder } from '../../content/caseStudies'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function CaseStudyOutcomes({ study, onSelect }) {
  const index = caseStudyOrder.indexOf(study.id)
  const prevId = caseStudyOrder[(index - 1 + caseStudyOrder.length) % caseStudyOrder.length]
  const nextId = caseStudyOrder[(index + 1) % caseStudyOrder.length]

  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
      <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            {caseStudiesPage.outcomes.marker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {caseStudiesPage.outcomes.title}
          </h2>
        </div>

        <div className="overflow-x-auto rounded border border-outline-variant">
          <table className="min-w-full border-collapse bg-surface-container-lowest text-left">
            <thead className="bg-surface-container-low">
              <tr>
                <th className="px-5 py-3.5 font-mono text-mono-sm uppercase text-on-surface">
                  Metric
                </th>
                <th className="px-5 py-3.5 font-mono text-mono-sm uppercase text-on-surface-variant">
                  Before LAVEXA
                </th>
                <th className="px-5 py-3.5 font-mono text-mono-sm uppercase text-primary">
                  After LAVEXA
                </th>
              </tr>
            </thead>
            <tbody>
              {study.benchmarks.map((row) => (
                <tr key={row.metric} className="border-t border-outline-variant">
                  <td className="px-5 py-3.5 font-title text-title-md text-on-surface">
                    {row.metric}
                  </td>
                  <td className="px-5 py-3.5 font-body text-body-sm text-on-surface-variant">
                    {row.before}
                  </td>
                  <td className="px-5 py-3.5 font-body text-body-sm text-on-surface">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => onSelect(prevId)}>
              Previous Case Study
            </Button>
            <Button variant="secondary" onClick={() => onSelect(nextId)}>
              Next Case Study
            </Button>
          </div>
          <Button to={caseStudiesPage.ctaTo} icon="arrow_forward">
            {caseStudiesPage.ctaLabel}
          </Button>
        </div>
      </Container>
    </ScrollReveal>
  )
}
