import { Link, useLocation } from 'react-router-dom'
import {
  footerCompany,
  footerServices,
  site,
} from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Logo } from './Logo'

function parseHashTarget(to) {
  const hashIndex = to.indexOf('#')
  if (hashIndex === -1) return null
  return {
    pathname: to.slice(0, hashIndex) || '/',
    hash: to.slice(hashIndex),
    id: to.slice(hashIndex + 1),
  }
}

export function Footer() {
  const location = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  const handleServiceClick = (event, to) => {
    const target = parseHashTarget(to)
    if (!target) return

    const alreadyThere =
      location.pathname === target.pathname && location.hash === target.hash
    if (!alreadyThere) return

    event.preventDefault()
    const el = document.getElementById(target.id)
    if (!el) return
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-page-margin-mobile py-section-sm md:grid-cols-12 md:px-page-margin-desktop">
        <div className="flex flex-col gap-3 md:col-span-4">
          <Logo size="sm" />
          <p className="text-pretty font-body text-body-sm text-on-surface-variant">
            {site.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <span className="font-label text-label-md uppercase text-on-surface">Company</span>
          {footerCompany.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <span className="font-label text-label-md uppercase text-on-surface">Services</span>
          {footerServices.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={(event) => handleServiceClick(event, link.to)}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <span className="font-label text-label-md uppercase text-on-surface">Contact</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">{site.email}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">{site.careersEmail}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">{site.domain}</span>
          <span className="font-body text-body-sm text-on-surface-variant">{site.podsLabel}</span>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-page-margin-mobile py-4 sm:flex-row sm:items-center sm:justify-between md:px-page-margin-desktop">
          <span className="font-body text-body-sm text-on-surface-variant">{site.copyright}</span>
          <span className="font-mono text-mono-sm text-primary">{site.environment}</span>
        </div>
      </div>
    </footer>
  )
}
