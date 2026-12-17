import { home } from '../../content/about'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { HeroConstellation } from './HeroConstellation'
import { HeroTypewriter } from './HeroTypewriter'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-outline-variant bg-surface">
      <HeroConstellation />
      <Container className="relative z-10 grid grid-cols-1 items-center gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
        <div className="flex flex-col gap-gutter-lg md:col-span-7">
          <div className="lavexa-reveal">
            <Badge pulse>{home.badge}</Badge>
          </div>

          <h1 className="lavexa-reveal lavexa-delay-1 text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
            {home.titlePrefix}
            <HeroTypewriter phrases={home.typewriterPhrases} />
          </h1>

          <p className="lavexa-reveal lavexa-delay-2 max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
            <span className="md:hidden">{home.bodyMobile}</span>
            <span className="hidden md:inline">{home.body}</span>
          </p>

          <div className="lavexa-reveal lavexa-delay-3 flex flex-col gap-gutter-sm pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md">
            <Button
              to="/start-a-project"
              icon="arrow_forward"
              className="w-full transition-[transform,background-color] duration-state-change hover:-translate-y-0.5 sm:w-auto"
            >
              Start a Project
            </Button>
            <Button
              to="/services"
              variant="secondary"
              className="w-full transition-[transform,background-color,border-color] duration-state-change hover:-translate-y-0.5 sm:w-auto"
            >
              Explore Services
            </Button>
          </div>
        </div>

        <div className="lavexa-reveal lavexa-delay-4 flex flex-col gap-gutter-md md:col-span-5">
          <div className="group overflow-hidden rounded border border-outline-variant bg-surface-container-lowest p-2 transition-colors duration-surface-enter hover:border-primary md:p-3">
            <img
              src={home.heroImage}
              alt={home.heroImageAlt}
              className="h-48 w-full rounded-sm object-cover transition-transform duration-surface-enter group-hover:scale-[1.02] md:h-72"
              width={640}
              height={288}
            />
          </div>
          <div className="hidden items-center justify-between rounded border border-outline-variant bg-surface-container-low px-3 py-2 transition-colors duration-state-change hover:border-primary md:flex">
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {home.uptimeFile}
            </span>
            <span className="font-mono text-mono-sm text-primary">{home.uptimeValue}</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
