import { useState } from 'react'
import { InternshipApplicationForm } from '../components/careers/InternshipApplicationForm'
import { InternshipRoleCard } from '../components/careers/InternshipRoleCard'
import { MentorshipGrid } from '../components/careers/MentorshipGrid'
import { ScrollReveal } from '../components/motion/ScrollReveal'
import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import {
  careersForm,
  careersHero,
  internshipRoles,
  mentorshipSection,
  openingsSection,
} from '../content/careers'
import { pageMeta, site } from '../content/site'

export function Careers() {
  const [selectedTrack, setSelectedTrack] = useState('web-dev')

  function handleApply(trackId) {
    setSelectedTrack(trackId)
  }

  return (
    <>
      <PageMeta title={pageMeta.careers.title} description={pageMeta.careers.description} />

      <section className="border-b border-outline-variant bg-surface">
        <Container className="grid grid-cols-1 items-end gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="flex flex-col gap-gutter-md md:col-span-8">
            <div className="lavexa-reveal">
              <Badge pulse>{careersHero.badge}</Badge>
            </div>
            <h1 className="lavexa-reveal lavexa-delay-1 text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {careersHero.title}
            </h1>
            <p className="lavexa-reveal lavexa-delay-2 max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
              {careersHero.body}
            </p>
          </div>

          <div className="lavexa-reveal lavexa-delay-3 hidden flex-col gap-2 rounded border border-outline-variant bg-surface-container-low p-6 transition-[transform,border-color] duration-surface-enter hover:-translate-y-0.5 hover:border-primary md:col-span-4 md:flex">
            <span className="font-mono text-mono-sm text-secondary">
              {careersHero.program.label}
            </span>
            <span className="font-title text-title-lg text-on-surface">
              {careersHero.program.title}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {careersHero.program.detail}
            </span>
          </div>
        </Container>
      </section>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-gutter-md py-section-sm md:gap-gutter-xl md:py-section-lg">
          <div className="flex flex-col gap-gutter-sm">
            <SectionMarker>{openingsSection.marker}</SectionMarker>
            <h2 className="hidden font-headline text-headline-lg text-on-surface md:block">
              {openingsSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
            {internshipRoles.map((role) => (
              <InternshipRoleCard key={role.id} role={role} onApply={handleApply} />
            ))}
          </div>
        </Container>
      </ScrollReveal>

      <ScrollReveal as="section" className="border-b border-outline-variant bg-surface">
        <Container className="flex flex-col gap-gutter-xl py-section-sm md:py-section-lg">
          <div className="flex flex-col gap-gutter-sm">
            <SectionMarker>{mentorshipSection.marker}</SectionMarker>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {mentorshipSection.title}
            </h2>
          </div>
          <MentorshipGrid />
        </Container>
      </ScrollReveal>

      <ScrollReveal
        as="section"
        id="apply-internship"
        className="scroll-mt-24 bg-surface-container-low"
      >
        <Container className="grid grid-cols-1 items-start gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="flex flex-col gap-gutter-md md:col-span-5">
            <SectionMarker>{careersForm.marker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              <span className="md:hidden">{careersForm.titleMobile}</span>
              <span className="hidden md:inline">{careersForm.title}</span>
            </h2>
            <p className="hidden text-pretty font-body text-body-md text-on-surface-variant md:block">
              {careersForm.body}
            </p>
            <div className="hidden flex-col gap-1 rounded border border-outline-variant bg-surface-container-lowest p-4 md:flex">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {careersForm.recruitingLabel}
              </span>
              <span className="font-title text-title-md text-primary">{site.careersEmail}</span>
            </div>
          </div>

          <div className="md:col-span-7">
            <InternshipApplicationForm selectedTrack={selectedTrack} />
          </div>
        </Container>
      </ScrollReveal>
    </>
  )
}
