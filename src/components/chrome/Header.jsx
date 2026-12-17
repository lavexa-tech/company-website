import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../../content/site'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Logo } from './Logo'

function DesktopNav() {
  return (
    <nav aria-label="Primary Navigation" className="hidden items-center gap-gutter-xl md:flex">
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) =>
            `py-1 font-label text-label-lg transition-colors duration-state-change ${
              isActive
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-page-margin-mobile py-3 md:min-h-20 md:px-page-margin-desktop">
        <div className="md:hidden">
          <Logo size="sm" />
        </div>
        <div className="hidden md:block">
          <Logo />
        </div>

        <DesktopNav />

        <div className="hidden md:block">
          <Button to="/start-a-project">Start a Project</Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            to="/start-a-project"
            className="px-3 py-2 text-label-md"
            onClick={() => setOpen(false)}
          >
            Start Project
          </Button>
          <Button
            variant="icon"
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} className="text-[20px]" />
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col gap-2 border-t border-outline-variant bg-surface-container-low px-page-margin-mobile py-3 md:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-1 font-label text-label-lg ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
