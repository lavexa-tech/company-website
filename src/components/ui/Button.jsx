import { Link } from 'react-router-dom'
import { Icon } from './Icon'

const variants = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-container border border-transparent',
  secondary:
    'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low hover:border-primary',
  icon: 'w-10 h-10 bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded font-label text-label-lg transition-[transform,colors,background-color,border-color] duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 disabled:hover:translate-y-0'

export function Button({
  as,
  to,
  href,
  variant = 'primary',
  icon,
  iconPosition = 'end',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const padding = variant === 'icon' || className.includes('px-') ? '' : 'px-6 py-3'
  const classes = `${base} ${variants[variant] || variants.primary} ${padding} ${className}`

  const content =
    variant === 'icon' ? (
      children
    ) : (
      <>
        {icon && iconPosition === 'start' ? <Icon name={icon} className="text-[18px]" /> : null}
        {children ? <span>{children}</span> : null}
        {icon && iconPosition === 'end' ? <Icon name={icon} className="text-[18px]" /> : null}
      </>
    )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  const Tag = as || 'button'
  return (
    <Tag type={Tag === 'button' ? type : undefined} className={classes} {...props}>
      {content}
    </Tag>
  )
}
