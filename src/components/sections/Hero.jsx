import { home } from '../../content/about'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <Container className="grid grid-cols-1 items-center gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
        <div className="flex flex-col gap-gutter-lg md:col-span-7">
          <div>
            <Badge>{home.badge}</Badge>
          </div>

          <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
            {home.title}
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
            <span className="md:hidden">{home.bodyMobile}</span>
            <span className="hidden md:inline">{home.body}</span>
          </p>

          <div className="flex flex-col gap-gutter-sm pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md">
            <Button to="/start-a-project" icon="arrow_forward" className="w-full sm:w-auto">
              Start a Project
            </Button>
            <Button to="/services" variant="secondary" className="w-full sm:w-auto">
              Explore Services
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md md:col-span-5">
          <div className="rounded border border-outline-variant bg-surface-container-lowest p-2 md:p-3">
            <img
              src={home.heroImage}
              alt={home.heroImageAlt}
              className="h-48 w-full rounded-sm object-cover md:h-72"
              width={640}
              height={288}
            />
          </div>
          <div className="hidden items-center justify-between rounded border border-outline-variant bg-surface-container-low px-3 py-2 md:flex">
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
