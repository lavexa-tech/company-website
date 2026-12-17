import { clients, clientsSection } from '../../content/clients'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Container } from '../ui/Container'
import { SectionMarker } from '../ui/SectionMarker'
import { ScrollReveal } from '../motion/ScrollReveal'

function ClientChip({ client }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded border border-outline-variant bg-surface-container-lowest px-6 py-4 transition-colors duration-state-change hover:border-primary">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-sm bg-surface-variant font-mono text-mono-sm font-medium text-primary"
        aria-hidden="true"
      >
        {client.mark}
      </span>
      <div className="flex flex-col">
        <span className="whitespace-nowrap font-title text-title-md text-on-surface">
          {client.name}
        </span>
        <span className="font-mono text-mono-sm text-on-surface-variant">{client.sector}</span>
      </div>
    </div>
  )
}

function MarqueeRow({ items, direction }) {
  const trackClass =
    direction === 'left' ? 'lavexa-marquee-track-left' : 'lavexa-marquee-track-right'

  return (
    <div className="lavexa-marquee-row lavexa-marquee-mask overflow-hidden">
      <div className={`${trackClass} gap-gutter-md`}>
        <div className="flex shrink-0 items-center gap-gutter-md">
          {items.map((client) => (
            <ClientChip key={`${direction}-a-${client.name}`} client={client} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-gutter-md" aria-hidden="true">
          {items.map((client) => (
            <ClientChip key={`${direction}-b-${client.name}`} client={client} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function ClientsMarquee() {
  const reducedMotion = usePrefersReducedMotion()
  const midpoint = Math.ceil(clients.length / 2)
  const rowOne = clients.slice(0, midpoint)
  const rowTwo = clients.slice(midpoint)

  return (
    <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
      <Container className="flex flex-col gap-gutter-sm pt-section-sm pb-gutter-lg md:flex-row md:items-end md:justify-between md:gap-gutter-lg md:pt-[64px]">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <SectionMarker>{clientsSection.marker}</SectionMarker>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {clientsSection.title}
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {clientsSection.body}
          </p>
        </div>
        <span className="shrink-0 font-mono text-mono-sm text-on-surface-variant">
          {clientsSection.retention}
        </span>
      </Container>

      <div className="flex flex-col gap-gutter-md pb-section-sm">
        {reducedMotion ? (
          <Container className="flex flex-wrap gap-gutter-md">
            {clients.map((client) => (
              <ClientChip key={client.name} client={client} />
            ))}
          </Container>
        ) : (
          <>
            <MarqueeRow items={rowOne} direction="right" />
            <MarqueeRow items={rowTwo} direction="left" />
          </>
        )}
      </div>
    </ScrollReveal>
  )
}
