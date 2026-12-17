import { Link } from 'react-router-dom'
import { home } from '../../content/about'
import { services } from '../../content/services'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { SectionMarker } from '../ui/SectionMarker'
import { Tag } from '../ui/Tag'

export function CapabilitiesPreview() {
  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
      <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-gutter-lg md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <SectionMarker>{home.capabilitiesMarker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {home.capabilitiesTitle}
            </h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {home.capabilitiesBody}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-primary-container"
          >
            <span>View all services</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.id} className="flex h-full flex-col justify-between gap-6 p-6">
              <div className="flex flex-col gap-3">
                <header className="flex items-center justify-between">
                  <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
                  <Icon name={service.icon} className="text-[22px] text-primary" />
                </header>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  {service.body}
                </p>
              </div>
              <footer className="flex flex-wrap gap-2 border-t border-outline-variant pt-4">
                {service.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </footer>
            </Card>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
