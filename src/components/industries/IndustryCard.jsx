import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function IndustryCard({ industry }) {
  return (
    <Card className="flex h-full flex-col justify-between gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-3">
        <header className="flex items-center justify-between">
          <span className="font-mono text-mono-sm text-secondary">{industry.code}</span>
          <Icon name={industry.icon} className="text-[24px] text-primary" />
        </header>
        <h2 className="font-headline text-headline-md text-on-surface">{industry.title}</h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          {industry.body}
        </p>
      </div>
      <footer className="flex flex-col gap-3 border-t border-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-mono-sm text-on-surface-variant">
          {industry.compliance}
        </span>
        <Link
          to="/start-a-project"
          className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-primary-container"
        >
          <span>{industry.ctaLabel}</span>
          <Icon name="arrow_forward" className="text-[16px]" />
        </Link>
      </footer>
    </Card>
  )
}
