import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Scrolls to the element matching location.hash when on an allowed pathname.
 * @param {string|string[]} pathname - Path(s) where hash scrolling is active
 * @param {string[]=} allowedIds - Optional allowlist of hash ids (without #)
 */
export function useScrollToHash(pathname, allowedIds) {
  const { pathname: currentPath, hash } = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const paths = Array.isArray(pathname) ? pathname : [pathname]
    if (!paths.includes(currentPath) || !hash) return undefined

    const id = hash.replace(/^#/, '')
    if (allowedIds && !allowedIds.includes(id)) return undefined

    const timer = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }, 80)

    return () => window.clearTimeout(timer)
  }, [allowedIds, currentPath, hash, pathname, reducedMotion])
}
