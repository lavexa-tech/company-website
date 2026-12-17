import { Link } from 'react-router-dom'
import { caseStudies, caseStudiesPage } from '../../content/caseStudies'
import { Icon } from '../ui/Icon'

export function CaseStudyTabs({ activeId, onSelect }) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/#case-studies"
          className="inline-flex items-center gap-2 font-mono text-mono-sm text-primary hover:underline"
        >
          <Icon name="arrow_back" className="text-[16px]" />
          <span>{caseStudiesPage.backLabel}</span>
        </Link>
        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
          {caseStudiesPage.eyebrow}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Select Case Study Domain"
        className="flex flex-wrap gap-1.5 md:gap-2"
      >
        {caseStudies.map((study) => {
          const active = study.id === activeId
          return (
            <button
              key={study.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="case-study-panel"
              id={`case-study-tab-${study.id}`}
              onClick={() => onSelect(study.id)}
              className={`rounded border px-2.5 py-1.5 font-mono text-mono-sm transition-colors duration-state-change md:px-4 md:py-2 ${
                active
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary'
              }`}
            >
              <span className="md:hidden">{study.tabLabelShort}</span>
              <span className="hidden md:inline">{study.tabLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
