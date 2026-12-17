import { Link } from 'react-router-dom'
import { home } from '../../content/about'
import { industries } from '../../content/industries'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { SectionMarker } from '../ui/SectionMarker'

export function DomainsGrid() {
  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
      <Container className="flex flex-col gap-gutter-md py-section-sm md:gap-gutter-xl md:py-section-lg">
        <div className="flex flex-col gap-gutter-lg md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <SectionMarker>{home.domainsMarker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {home.domainsTitle}
            </h2>
            <p className="hidden text-pretty font-body text-body-md text-on-surface-variant md:block">
              {home.domainsBody}
            </p>
          </div>
          <Link
            to="/industries"
            className="hidden items-center gap-1.5 font-label text-label-lg text-primary hover:text-primary-container md:inline-flex"
          >
            <span>View all industries we serve</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>

        <div className="hidden grid-cols-3 gap-gutter-lg md:grid">
          {industries.map((industry) => (
            <Card
              key={industry.id}
              as={Link}
              to="/industries"
              className="flex h-full flex-col justify-between gap-3 p-6 transition-colors duration-state-change hover:border-primary"
            >
              <header className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-lg text-on-surface">{industry.title}</h3>
                <Icon name={industry.icon} className="text-[20px] text-primary" />
              </header>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {industry.homeSummary}
              </p>
            </Card>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm md:hidden">
          {industries.slice(0, 4).map((industry) => (
            <Link
              key={industry.id}
              to="/industries"
              className="flex items-center justify-between rounded border border-outline-variant bg-surface-container-lowest p-4"
            >
              <span className="font-title text-title-md text-on-surface">{industry.title}</span>
              <Icon name={industry.icon} className="text-[20px] text-primary" />
            </Link>
          ))}
          <Link
            to="/industries"
            className="inline-flex items-center gap-1 pt-1 font-label text-label-lg text-primary"
          >
            <span>View all industries</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>
      </Container>
    </ScrollReveal>
  )
}
