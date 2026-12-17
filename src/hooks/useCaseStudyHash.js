import { useCallback, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { resolveCaseStudyId } from '../content/caseStudies'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useCaseStudyHash() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const reducedMotion = usePrefersReducedMotion()
  const id = resolveCaseStudyId(hash)
  const previousId = useRef(id)

  const select = useCallback(
    (nextId) => {
      navigate({ hash: nextId }, { replace: false })
    },
    [navigate],
  )

  useEffect(() => {
    if (previousId.current === id) return
    previousId.current = id
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [id, reducedMotion])

  return { id, select }
}
