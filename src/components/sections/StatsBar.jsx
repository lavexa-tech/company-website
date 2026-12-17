import { useEffect, useState } from 'react'
import { metrics } from '../../content/metrics'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Container } from '../ui/Container'

function useCountUp(target, suffix, enabled) {
  const [display, setDisplay] = useState(enabled ? `0${suffix}` : `${target}${suffix}`)

  useEffect(() => {
    if (!enabled) {
      setDisplay(`${target}${suffix}`)
      return undefined
    }

    let frameId = 0
    const start = performance.now()
    const duration = 900

    function step(now) {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setDisplay(`${Math.round(target * eased)}${suffix}`)
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        setDisplay(`${target}${suffix}`)
      }
    }

    frameId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frameId)
  }, [enabled, suffix, target])

  return display
}

function MetricValue({ metric, animate }) {
  const value = useCountUp(metric.countTo, metric.suffix, animate)
  return (
    <span className="font-display text-display-md-mobile text-primary tabular-nums md:text-display-md">
      {value}
    </span>
  )
}

export function StatsBar() {
  const reducedMotion = usePrefersReducedMotion()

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
            <MetricValue metric={metric} animate={!reducedMotion} />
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
