import { SpecPanel } from '../components/about/SpecPanel'
import { WhyGrid } from '../components/about/WhyGrid'
import { ScrollReveal } from '../components/motion/ScrollReveal'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { about } from '../content/about'
import { pageMeta } from '../content/site'

export function About() {
  return (
    <>
      <PageMeta title={pageMeta.about.title} description={pageMeta.about.description} />

      <section className="border-b border-outline-variant bg-surface">
        <Container className="grid grid-cols-1 items-center gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="flex flex-col gap-gutter-md md:col-span-6">
            <SectionMarker className="lavexa-reveal">{about.marker}</SectionMarker>
            <h1 className="lavexa-reveal lavexa-delay-1 text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {about.title}
            </h1>
            <p className="lavexa-reveal lavexa-delay-2 text-pretty font-body text-body-lg text-on-surface-variant">
              {about.body}
            </p>
          </div>
          <div className="lavexa-reveal lavexa-delay-3 group overflow-hidden rounded border border-outline-variant bg-surface-container-lowest p-3 transition-colors duration-surface-enter hover:border-primary md:col-span-6">
            <img
              src={about.image}
              alt={about.imageAlt}
              className="h-48 w-full rounded-sm object-cover transition-transform duration-surface-enter group-hover:scale-[1.02] md:h-80"
              width={640}
              height={320}
            />
          </div>
        </Container>
      </section>

      <ScrollReveal
        as="section"
        className="border-b border-outline-variant bg-surface-container-low"
      >
        <Container className="grid grid-cols-1 items-start gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="flex flex-col gap-gutter-sm md:col-span-5">
            <SectionMarker>{about.specMarker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {about.specTitle}
            </h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {about.specBody}
            </p>
          </div>
          <div className="md:col-span-7">
            <SpecPanel fileName={about.specFile} rows={about.specRows} />
          </div>
        </Container>
      </ScrollReveal>

      <ScrollReveal as="section" className="bg-surface">
        <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
          <div className="flex flex-col gap-gutter-sm">
            <SectionMarker>{about.whyMarker}</SectionMarker>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {about.whyTitle}
            </h2>
          </div>
          <WhyGrid cards={about.whyCards} />
        </Container>
      </ScrollReveal>
    </>
  )
}
