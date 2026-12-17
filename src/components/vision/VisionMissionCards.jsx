import { visionMissionCards } from '../../content/vision'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function VisionMissionCards() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
      {visionMissionCards.map((card) => (
        <Card key={card.id} className="flex h-full flex-col justify-between gap-6 p-6 md:p-8">
          <div className="flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-secondary">{card.code}</span>
              <Icon name={card.icon} className="text-[24px] text-primary" />
            </header>

            <h2 className="text-balance font-headline text-headline-sm text-on-surface md:text-headline-md">
              {card.titleMobile ? (
                <>
                  <span className="md:hidden">{card.titleMobile}</span>
                  <span className="hidden md:inline">{card.title}</span>
                </>
              ) : (
                card.title
              )}
            </h2>

            <p className="text-pretty font-body text-body-md text-on-surface-variant">{card.body}</p>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4 md:gap-4">
            <span className="font-mono text-mono-sm text-primary">{card.footerPrimary}</span>
            <span className="rounded-sm bg-surface-variant px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
              {card.footerTag}
            </span>
          </footer>
        </Card>
      ))}
    </div>
  )
}
