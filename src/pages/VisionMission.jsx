import { ScrollReveal } from '../components/motion/ScrollReveal'
import { PrinciplesGrid } from '../components/vision/PrinciplesGrid'
import { VisionMissionCards } from '../components/vision/VisionMissionCards'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import {
  principlesSection,
  visionCta,
  visionHero,
} from '../content/vision'
import { pageMeta } from '../content/site'

export function VisionMission() {
  return (
    <>
      <PageMeta
        title={pageMeta.visionMission.title}
        description={pageMeta.visionMission.description}
      />

      <section className="border-b border-outline-variant bg-surface">
        <Container className="grid grid-cols-1 items-end gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="flex flex-col gap-gutter-md md:col-span-8">
            <div className="lavexa-reveal">
              <Badge pulse>{visionHero.badge}</Badge>
            </div>
            <h1 className="lavexa-reveal lavexa-delay-1 text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {visionHero.title}
            </h1>
            <p className="lavexa-reveal lavexa-delay-2 max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
              {visionHero.body}
            </p>
          </div>

          <div className="lavexa-reveal lavexa-delay-3 hidden flex-col gap-2 rounded border border-outline-variant bg-surface-container-low p-6 transition-[transform,border-color] duration-surface-enter hover:-translate-y-0.5 hover:border-primary md:col-span-4 md:flex">
            <span className="font-mono text-mono-sm text-secondary">
              {visionHero.northStar.label}
            </span>
            <span className="font-title text-title-lg text-on-surface">
              {visionHero.northStar.title}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {visionHero.northStar.detail}
            </span>
          </div>
        </Container>
      </section>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="py-section-sm md:py-section-lg">
          <VisionMissionCards />
        </Container>
      </ScrollReveal>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
        <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <SectionMarker>{principlesSection.marker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              <span className="md:hidden">{principlesSection.titleMobile}</span>
              <span className="hidden md:inline">{principlesSection.title}</span>
            </h2>
          </div>
          <PrinciplesGrid />
        </Container>
      </ScrollReveal>

      <ScrollReveal as="section" className="bg-surface-container-low">
        <Container className="flex flex-col items-start justify-between gap-gutter-xl py-section-sm md:flex-row md:items-center md:py-section-lg">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionMarker>{visionCta.marker}</SectionMarker>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {visionCta.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{visionCta.body}</p>
          </div>
          <div className="flex w-full flex-col gap-gutter-md sm:w-auto sm:flex-row sm:items-center">
            <Button to={visionCta.primaryTo} className="w-full sm:w-auto">
              {visionCta.primaryLabel}
            </Button>
            <Button to={visionCta.secondaryTo} variant="secondary" className="w-full sm:w-auto">
              {visionCta.secondaryLabel}
            </Button>
          </div>
        </Container>
      </ScrollReveal>
    </>
  )
}
