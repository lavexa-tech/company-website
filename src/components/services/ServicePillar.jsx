import { Card } from '../ui/Card'
import { Tag } from '../ui/Tag'

export function ServicePillar({ service }) {
  return (
    <article
      id={service.id}
      className="scroll-mt-24 grid grid-cols-1 items-start gap-gutter-xl rounded border border-outline-variant bg-surface-container-lowest p-6 md:grid-cols-12 md:p-8"
    >
      <div className="flex flex-col gap-gutter-sm md:col-span-5">
        <span className="font-mono text-mono-sm text-secondary">{service.code}</span>
        <h2 className="font-headline text-headline-md text-on-surface">{service.title}</h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          {service.body}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {service.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 md:col-span-7">
        {service.capabilities.map((capability) => (
          <Card
            key={capability.title}
            className="flex flex-col gap-1 border-outline-variant bg-surface-container-low p-4"
          >
            <span className="font-title text-title-md text-on-surface">{capability.title}</span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {capability.body}
            </span>
          </Card>
        ))}
      </div>
    </article>
  )
}
