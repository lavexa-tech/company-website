export function SpecPanel({ fileName, rows }) {
  return (
    <div className="flex flex-col gap-4 rounded border border-outline-variant bg-surface-container-lowest p-6">
      <div className="flex items-center justify-between border-b border-outline-variant pb-3">
        <span className="font-mono text-mono-md text-primary">{fileName}</span>
        <span className="font-mono text-mono-sm text-secondary">VERIFIED</span>
      </div>
      <div className="grid grid-cols-1 gap-gutter-md font-mono text-mono-sm sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex flex-col gap-1 rounded border border-outline-variant bg-surface-container-low p-4"
          >
            <span className="text-on-surface-variant">{row.key}</span>
            <span className="text-on-surface">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
