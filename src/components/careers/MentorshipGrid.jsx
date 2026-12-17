import { mentorshipCards } from '../../content/careers'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function MentorshipGrid() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
      {mentorshipCards.map((card) => (
        <Card
          key={card.id}
          className="flex h-full flex-col gap-3 border-outline-variant bg-surface-container-low p-6"
        >
          <Icon name={card.icon} className="text-[22px] text-primary" />
          <h3 className="font-title text-title-lg text-on-surface">{card.title}</h3>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">{card.body}</p>
        </Card>
      ))}
    </div>
  )
}
