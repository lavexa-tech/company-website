export function Badge({ children, className = '', pulse = false }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 rounded-sm border border-primary bg-surface-variant px-2.5 py-1 font-mono text-mono-sm text-primary ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        {pulse ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
        ) : null}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
      </span>
      <span>{children}</span>
    </span>
  )
}
