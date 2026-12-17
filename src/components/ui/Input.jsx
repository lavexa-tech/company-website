const fieldClass =
  'w-full rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant transition-colors duration-state-change focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

export function Input({ label, id, className = '', ...props }) {
  const inputId = id || props.name
  return (
    <label className="flex flex-col gap-1.5" htmlFor={inputId}>
      {label ? (
        <span className="font-label text-label-md text-on-surface">{label}</span>
      ) : null}
      <input id={inputId} className={`${fieldClass} ${className}`} {...props} />
    </label>
  )
}

export function InputWithIcon({ label, id, icon, className = '', ...props }) {
  const inputId = id || props.name
  return (
    <label className="flex flex-col gap-1.5" htmlFor={inputId}>
      {label ? (
        <span className="font-label text-label-md text-on-surface">{label}</span>
      ) : null}
      <div className="relative flex items-center">
        <span
          className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[18px] text-on-surface-variant"
          aria-hidden="true"
        >
          {icon}
        </span>
        <input
          id={inputId}
          className={`${fieldClass} pl-10 ${className}`}
          {...props}
        />
      </div>
    </label>
  )
}

export function Textarea({ label, id, className = '', ...props }) {
  const inputId = id || props.name
  return (
    <label className="flex flex-col gap-1.5" htmlFor={inputId}>
      {label ? (
        <span className="font-label text-label-md text-on-surface">{label}</span>
      ) : null}
      <textarea id={inputId} className={`${fieldClass} ${className}`} {...props} />
    </label>
  )
}

export function CheckboxTile({ label, checked, onChange, name, value }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded border border-outline-variant bg-surface-container-low p-3 hover:border-primary">
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="rounded-sm border-outline-variant text-primary focus:ring-primary"
      />
      <span className="font-body text-body-sm text-on-surface">{label}</span>
    </label>
  )
}
