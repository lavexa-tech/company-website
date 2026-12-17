import { pageMeta } from '../content/site'
import { CapabilitiesPreview } from '../components/sections/CapabilitiesPreview'
import { CaseStudiesPreview } from '../components/sections/CaseStudiesPreview'
import { ClientsMarquee } from '../components/sections/ClientsMarquee'
import { DomainsGrid } from '../components/sections/DomainsGrid'
import { EngineeringPillars } from '../components/sections/EngineeringPillars'
import { Hero } from '../components/sections/Hero'
import { ProcessPhases } from '../components/sections/ProcessPhases'
import { ProjectCta } from '../components/sections/ProjectCta'
import { StatsBar } from '../components/sections/StatsBar'
import { PageMeta } from '../components/ui/PageMeta'

export function Home() {
  return (
    <>
      <PageMeta title={pageMeta.home.title} description={pageMeta.home.description} />
      <Hero />
      <StatsBar />
      <ClientsMarquee />
      <DomainsGrid />
      <EngineeringPillars />
      <ProcessPhases />
      <CapabilitiesPreview />
      <CaseStudiesPreview />
      <ProjectCta />
    </>
  )
}
