import { metrics } from '../../content/metrics'
import { Container } from '../ui/Container'

export function StatsBar() {
  return (
    <section className="border-b border-outline-variant bg-surface-container-low">
      <Container className="grid grid-cols-2 gap-gutter-md py-gutter-xl md:grid-cols-4 md:gap-gutter-lg">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className={`flex flex-col gap-1 rounded border border-outline-variant bg-surface-container-lowest p-4 md:rounded-none md:border-0 md:bg-transparent md:p-0 ${
              index < metrics.length - 1 ? 'md:border-r md:border-outline-variant md:pr-6' : ''
            }`}
          >
            <span className="font-display text-display-md-mobile text-primary tabular-nums md:text-display-md">
              {metric.value}
            </span>
            <span className="font-label text-label-md text-on-surface md:text-label-lg">
              {metric.label}
            </span>
            <span className="hidden font-body text-body-sm text-on-surface-variant md:block">
              {metric.detail}
            </span>
          </div>
        ))}
      </Container>
    </section>
  )
}
