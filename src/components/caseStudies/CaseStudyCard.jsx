import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { Tag } from '../ui/Tag'

export function CaseStudyCard({ study }) {
  const { card } = study

  return (
    <Link
      to={`/case-studies#${study.id}`}
      className="group flex h-full flex-col justify-between gap-5 rounded border border-outline-variant bg-surface-container-lowest p-5 transition-[transform,border-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-primary md:p-6"
    >
      <div className="flex flex-col gap-3 md:gap-4">
        <header className="flex items-center justify-between gap-3">
          <span className="rounded-sm bg-primary/10 px-2.5 py-1 font-mono text-mono-sm uppercase text-primary">
            {study.domainLabel} · {study.practice}
          </span>
          <Icon name={study.icon} className="text-[22px] text-primary" />
        </header>
        <h3 className="text-balance font-title text-title-lg text-on-surface transition-colors duration-state-change group-hover:text-primary">
          {study.title}
        </h3>
        <div className="flex flex-col gap-2.5">
          <p className="text-pretty font-body text-body-sm text-on-surface-variant">
            <strong className="text-on-surface">Challenge:</strong> {card.challenge}
          </p>
          <p className="hidden text-pretty font-body text-body-sm text-on-surface-variant md:block">
            <strong className="text-on-surface">Solution:</strong> {card.solution}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-outline-variant pt-4">
        <div className="hidden grid-cols-3 gap-3 md:grid">
          {card.kpis.map((kpi) => (
            <div key={kpi.label} className="flex flex-col gap-0.5">
              <span className="font-headline text-title-lg tabular-nums text-primary">
                {kpi.value}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">{kpi.label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 md:hidden">
          <span className="font-mono text-mono-sm tabular-nums text-primary">
            {card.kpis[0].value} {card.kpis[0].label} · {card.kpis[1].value}
          </span>
          <span className="shrink-0 font-mono text-mono-sm text-primary">5-Page Dossier →</span>
        </div>
        <footer className="hidden items-center justify-between gap-2 md:flex">
          <div className="flex flex-wrap gap-2">
            {card.stack.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-primary">
            5-Page Dossier →
          </span>
        </footer>
      </div>
    </Link>
  )
}
