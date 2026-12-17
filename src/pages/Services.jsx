import { ScrollReveal } from '../components/motion/ScrollReveal'
import { ServicePillar } from '../components/services/ServicePillar'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { services } from '../content/services'
import { pageMeta } from '../content/site'
import { useScrollToHash } from '../hooks/useScrollToHash'

const SERVICE_HASH_IDS = services.map((service) => service.id)

export function Services() {
  useScrollToHash('/services', SERVICE_HASH_IDS)

  return (
    <>
      <PageMeta title={pageMeta.services.title} description={pageMeta.services.description} />

      <section className="border-b border-outline-variant bg-surface">
        <Container className="flex flex-col gap-gutter-md py-section-sm md:py-section-lg">
          <SectionMarker className="lavexa-reveal">// Capabilities Matrix</SectionMarker>
          <h1 className="lavexa-reveal lavexa-delay-1 max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Comprehensive Product Engineering
          </h1>
          <p className="lavexa-reveal lavexa-delay-2 max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
            We deploy cross-functional senior squads to engineer reliable software systems,
            intelligent automation pipelines, and audited cloud infrastructure.
          </p>
        </Container>
      </section>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
          {services.map((service) => (
            <ServicePillar key={service.id} service={service} />
          ))}
        </Container>
      </ScrollReveal>

      <ScrollReveal as="section" className="bg-surface">
        <Container className="flex flex-col items-start justify-between gap-gutter-xl py-section-sm md:flex-row md:items-center md:py-section-lg">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Need a dedicated engineering squad?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Share your technical scope and receive an architecture assessment within one business
              day.
            </p>
          </div>
          <Button to="/start-a-project">Start a Project</Button>
        </Container>
      </ScrollReveal>
    </>
  )
}
