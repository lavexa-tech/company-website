import { site } from '../../content/site'
import { SectionMarker } from '../ui/SectionMarker'

export function ContactChannels() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-sm">
        <SectionMarker>// Initializing Project</SectionMarker>
        <h1 className="text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
          Ready to build something extraordinary?
        </h1>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          Let&apos;s map out your project requirements, technology roadmap, and deployment timeline.
          Connect with our core engineering squad directly.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded border border-outline-variant bg-surface-container-lowest p-6">
        <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-on-surface-variant">DIRECT COMMUNICATION</span>
          <a
            href={`mailto:${site.email}`}
            className="font-title text-title-lg text-primary hover:text-primary-container"
          >
            {site.email}
          </a>
        </div>
        <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-on-surface-variant">SECURE DOMAIN</span>
          <span className="font-title text-title-lg text-on-surface">{site.domain}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-on-surface-variant">RESPONSE SLA</span>
          <span className="font-body text-body-md text-on-surface">{site.responseSla}</span>
        </div>
      </div>
    </div>
  )
}
