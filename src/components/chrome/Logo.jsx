import { Link } from 'react-router-dom'
import { site } from '../../content/site'

export function Logo({ size = 'md', className = '' }) {
  const markSize = size === 'sm' ? 'h-7 w-7 text-body-sm' : 'h-8 w-8 text-title-md'
  const gap = size === 'sm' ? 'gap-3' : 'gap-3'

  return (
    <Link to="/" className={`inline-flex items-center ${gap} text-on-surface ${className}`}>
      <span
        className={`${markSize} flex items-center justify-center rounded bg-primary font-display font-bold text-on-primary`}
        aria-hidden="true"
      >
        L
      </span>
      <span className="font-display text-headline-sm tracking-tight text-on-surface">
        {site.name}
      </span>
    </Link>
  )
}
