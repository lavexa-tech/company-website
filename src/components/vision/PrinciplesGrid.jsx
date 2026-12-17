import { principles } from '../../content/vision'
import { Card } from '../ui/Card'

export function PrinciplesGrid() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 md:grid-cols-4">
      {principles.map((principle) => (
        <Card key={principle.id} className="flex h-full flex-col gap-3 p-6">
          <span className="font-mono text-mono-sm text-secondary">{principle.code}</span>
          <h3 className="font-title text-title-lg text-on-surface">{principle.title}</h3>
          <p className="text-pretty font-body text-body-sm text-on-surface-variant">
            {principle.body}
          </p>
        </Card>
      ))}
    </div>
  )
}
