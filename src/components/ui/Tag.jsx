export function Tag({ children, className = '' }) {
  return (
    <span
      className={`rounded-sm bg-surface-variant px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant ${className}`}
    >
      {children}
    </span>
  )
}
