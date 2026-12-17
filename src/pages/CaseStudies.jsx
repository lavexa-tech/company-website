import { CaseStudyArchitecture } from '../components/caseStudies/CaseStudyArchitecture'
import { CaseStudyImplementation } from '../components/caseStudies/CaseStudyImplementation'
import { CaseStudyOutcomes } from '../components/caseStudies/CaseStudyOutcomes'
import { CaseStudyOverview } from '../components/caseStudies/CaseStudyOverview'
import { CaseStudyProblems } from '../components/caseStudies/CaseStudyProblems'
import { CaseStudyTabs } from '../components/caseStudies/CaseStudyTabs'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { caseStudyById } from '../content/caseStudies'
import { pageMeta } from '../content/site'
import { useCaseStudyHash } from '../hooks/useCaseStudyHash'

export function CaseStudies() {
  const { id, select } = useCaseStudyHash()
  const study = caseStudyById[id]

  return (
    <>
      <PageMeta
        title={pageMeta.caseStudies.title}
        description={pageMeta.caseStudies.description}
      />

      <section className="border-b border-outline-variant bg-surface-container-low">
        <Container className="py-section-sm">
          <CaseStudyTabs activeId={id} onSelect={select} />
        </Container>
      </section>

      <div key={id} id="case-study-panel" role="tabpanel" aria-labelledby={`case-study-tab-${id}`}>
        <CaseStudyOverview study={study} />
        <CaseStudyProblems study={study} />
        <CaseStudyArchitecture study={study} />
        <CaseStudyImplementation study={study} />
        <CaseStudyOutcomes study={study} onSelect={select} />
      </div>
    </>
  )
}
