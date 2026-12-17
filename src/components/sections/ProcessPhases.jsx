import { home } from '../../content/about'
import { processPhases } from '../../content/process'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Container } from '../ui/Container'
import { SectionMarker } from '../ui/SectionMarker'

export function ProcessPhases() {
  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
      <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <SectionMarker>{home.processMarker}</SectionMarker>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {home.processTitle}
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {home.processBody}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 md:grid-cols-4">
          {processPhases.map((phase) => (
            <article
              key={phase.code}
              className="flex h-full flex-col gap-3 rounded border border-outline-variant bg-surface-container-low p-6"
            >
              <span className="font-mono text-mono-md text-primary">{phase.code}</span>
              <h3 className="font-title text-title-lg text-on-surface">{phase.title}</h3>
              <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                {phase.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
