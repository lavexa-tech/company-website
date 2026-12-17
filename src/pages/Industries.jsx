import { IndustryCard } from '../components/industries/IndustryCard'
import { ScrollReveal } from '../components/motion/ScrollReveal'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { industries } from '../content/industries'
import { pageMeta } from '../content/site'

export function Industries() {
  return (
    <>
      <PageMeta title={pageMeta.industries.title} description={pageMeta.industries.description} />

      <section className="border-b border-outline-variant bg-surface">
        <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
          <SectionMarker className="lavexa-reveal">// Domains We Serve</SectionMarker>
          <h1 className="lavexa-reveal lavexa-delay-1 max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Built for industries where downtime isn&apos;t an option.
          </h1>
          <p className="lavexa-reveal lavexa-delay-2 max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
            We bring deep domain context, regulatory awareness, and production-proven patterns to
            every sector we engineer for.
          </p>
        </Container>
      </section>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="grid grid-cols-1 gap-gutter-lg py-section-sm md:grid-cols-2 md:py-section-lg">
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </Container>
      </ScrollReveal>
    </>
  )
}
