export function SectionMarker({ children, className = '' }) {
  return (
    <span className={`font-mono text-mono-sm uppercase text-primary ${className}`}>
      {children}
    </span>
  )
}
