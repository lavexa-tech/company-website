import { homeCtaHighlights, home } from '../../content/about'
import { site } from '../../content/site'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { SectionMarker } from '../ui/SectionMarker'

export function ProjectCta() {
  return (
    <ScrollReveal as="section" className="bg-surface">
      <Container className="grid grid-cols-1 items-center gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
        <div className="flex flex-col gap-gutter-md md:col-span-7">
          <SectionMarker>{home.ctaMarker}</SectionMarker>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {home.ctaTitle}
          </h2>
          <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
            {home.ctaBody}
          </p>
          <div className="flex flex-col gap-gutter-md pt-2 sm:flex-row sm:items-center sm:gap-gutter-lg">
            <Button to="/start-a-project">Submit Project Specifications</Button>
            <span className="font-mono text-mono-sm text-on-surface-variant">{site.email}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded border border-outline-variant bg-surface-container-low p-6 md:col-span-5">
          <div className="flex items-center justify-between border-b border-outline-variant pb-3">
            <span className="font-title text-title-md text-on-surface">Why LAVEXA</span>
            <span className="font-mono text-mono-sm text-primary">PARTNER MODEL</span>
          </div>
          <ul className="flex flex-col gap-3">
            {homeCtaHighlights.map((item) => (
              <li key={item.title} className="flex items-start gap-2.5">
                <Icon name="check_circle" className="mt-0.5 text-[18px] text-primary" />
                <span className="font-body text-body-sm text-on-surface-variant">
                  <strong className="text-on-surface">{item.title}</strong> {item.body}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </ScrollReveal>
  )
}
