import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function InternshipRoleCard({ role, onApply }) {
  return (
    <Card className="flex h-full flex-col justify-between gap-4 p-5 md:gap-6 md:p-8">
      <div className="flex flex-col gap-3 md:gap-4">
        <header className="flex items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-secondary md:hidden">{role.codeMobile}</span>
          <span className="hidden font-mono text-mono-sm text-secondary md:inline">{role.code}</span>
          <span className="font-mono text-mono-sm text-primary md:hidden">{role.durationMobile}</span>
          <span className="hidden rounded-sm bg-surface-variant px-2.5 py-1 font-mono text-mono-sm text-primary md:inline">
            {role.location}
          </span>
        </header>

        <h3 className="font-headline text-headline-sm text-on-surface md:text-headline-md">
          {role.title}
        </h3>

        <p className="text-pretty font-body text-body-sm text-on-surface-variant md:hidden">
          {role.bodyMobile}
        </p>
        <p className="hidden text-pretty font-body text-body-md text-on-surface-variant md:block">
          {role.body}
        </p>

        <div className="hidden flex-col gap-2 border-t border-outline-variant pt-4 md:flex">
          <span className="font-label text-label-md uppercase text-on-surface">{role.buildLabel}</span>
          <ul className="flex flex-col gap-2">
            {role.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <Icon name="check_circle" className="mt-0.5 text-[18px] text-primary" />
                <span className="font-body text-body-sm text-on-surface-variant">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1 md:gap-2">
          {role.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-surface-variant px-2 py-0.5 font-mono text-mono-sm text-on-surface-variant md:px-2.5 md:py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <footer className="flex flex-col gap-3 border-t border-outline-variant pt-4 md:flex-row md:items-center md:justify-between md:gap-4">
        <span className="hidden font-mono text-mono-sm text-on-surface-variant md:inline">
          {role.duration}
        </span>
        <Button
          type="button"
          href="#apply-internship"
          className="w-full px-5 py-2.5 md:w-auto"
          onClick={() => onApply?.(role.id)}
        >
          {role.cta}
        </Button>
      </footer>
    </Card>
  )
}
