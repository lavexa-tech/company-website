import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { caseStudies, caseStudiesSection } from '../../content/caseStudies'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { CaseStudyCard } from '../caseStudies/CaseStudyCard'
import { ScrollReveal } from '../motion/ScrollReveal'
import { Container } from '../ui/Container'
import { SectionMarker } from '../ui/SectionMarker'

export function CaseStudiesPreview() {
  const { hash, pathname } = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (pathname !== '/' || hash !== '#case-studies') return undefined
    const timer = window.setTimeout(() => {
      const el = document.getElementById('case-studies')
      if (!el) return
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [hash, pathname, reducedMotion])

  return (
    <ScrollReveal
      as="section"
      id="case-studies"
      className="scroll-mt-24 border-b border-outline-variant bg-surface-container-low md:bg-surface"
    >
      <Container className="flex flex-col gap-gutter-md py-section-sm md:gap-gutter-lg md:py-section-lg">
        <div className="grid grid-cols-1 items-end gap-gutter-md md:grid-cols-12 md:gap-gutter-xl">
          <div className="flex flex-col gap-3 md:col-span-7">
            <SectionMarker>{caseStudiesSection.marker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {caseStudiesSection.title}
            </h2>
          </div>
          <p className="hidden text-pretty font-body text-body-md text-on-surface-variant md:col-span-5 md:block">
            {caseStudiesSection.body}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
