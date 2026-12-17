import { Container } from '../ui/Container'
import { Tag } from '../ui/Tag'

export function CaseStudyOverview({ study }) {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <Container className="flex flex-col gap-gutter-lg py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-mono-sm uppercase text-primary">{study.badge}</span>
          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            {study.meta}
          </span>
          <h1 className="max-w-4xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            {study.title}
          </h1>
          <p className="max-w-3xl text-pretty font-body text-body-lg text-on-surface-variant">
            {study.overview}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {study.services.map((service) => (
              <Tag key={service}>{service}</Tag>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-5">
            <span className="font-mono text-mono-sm uppercase text-primary">
              Engagement Objectives
            </span>
            <ul className="flex flex-col gap-2">
              {study.objectives.map((objective) => (
                <li
                  key={objective}
                  className="rounded border border-outline-variant bg-surface-container-lowest p-4 font-body text-body-md text-on-surface-variant"
                >
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-7 md:grid-cols-2">
            {study.kpis.map((kpi, index) => (
              <div
                key={kpi.label}
                className={`rounded border border-outline-variant bg-surface-container-lowest p-4 ${
                  index > 1 ? 'hidden md:flex md:flex-col' : 'flex flex-col'
                } gap-0.5`}
              >
                <span className="font-headline text-title-lg tabular-nums text-primary">
                  {kpi.value}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
