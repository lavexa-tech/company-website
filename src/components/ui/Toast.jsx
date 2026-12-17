import { useEffect } from 'react'
import { Icon } from './Icon'

const variants = {
  success: 'border-primary bg-primary text-on-primary',
  error: 'border-error bg-error text-on-error',
}

export function Toast({ message, variant = 'success', open, onClose, duration = 4500 }) {
  useEffect(() => {
    if (!open || !message) return undefined
    const timer = window.setTimeout(() => onClose?.(), duration)
    return () => window.clearTimeout(timer)
  }, [duration, message, onClose, open])

  if (!open || !message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed top-20 right-4 z-50 flex justify-end md:top-24 md:right-6"
    >
      <div
        className={`pointer-events-auto flex w-[min(100vw-2rem,24rem)] items-start gap-3 rounded border px-4 py-3 ${variants[variant] || variants.success}`}
      >
        <Icon
          name={variant === 'error' ? 'error' : 'check_circle'}
          className="mt-0.5 shrink-0 text-[20px]"
        />
        <p className="flex-1 font-body text-body-sm">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded p-0.5 text-inherit opacity-80 transition-opacity duration-state-change hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary"
          aria-label="Dismiss"
        >
          <Icon name="close" className="text-[18px]" />
        </button>
      </div>
    </div>
  )
}
