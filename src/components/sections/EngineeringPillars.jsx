import { home } from '../../content/about'
import { pillars } from '../../content/pillars'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { SectionMarker } from '../ui/SectionMarker'

export function EngineeringPillars() {
  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
      <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-gutter-sm">
          <SectionMarker>{home.pillarsMarker}</SectionMarker>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {home.pillarsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="flex h-full flex-col gap-4 p-6">
              <header className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-secondary">{pillar.code}</span>
                <Icon name={pillar.icon} className="text-[22px] text-primary" />
              </header>
              <h3 className="font-title text-title-lg text-on-surface">{pillar.title}</h3>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {pillar.body}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
