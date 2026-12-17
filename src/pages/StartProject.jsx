import { ContactChannels } from '../components/contact/ContactChannels'
import { ProjectIntakeForm } from '../components/contact/ProjectIntakeForm'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { pageMeta } from '../content/site'

export function StartProject() {
  return (
    <>
      <PageMeta
        title={pageMeta.startProject.title}
        description={pageMeta.startProject.description}
      />
      <section className="bg-surface-container-low">
        <Container className="grid grid-cols-1 items-start gap-gutter-xl py-section-sm md:grid-cols-12 md:py-section-lg">
          <div className="md:col-span-5">
            <ContactChannels />
          </div>
          <div className="md:col-span-7">
            <ProjectIntakeForm />
          </div>
        </Container>
      </section>
    </>
  )
}
