export function Badge({ children, className = '' }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 rounded-sm border border-primary bg-surface-variant px-2.5 py-1 font-mono text-mono-sm text-primary ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
      <span>{children}</span>
    </span>
  )
}
