import { useCallback, useState } from 'react'
import { engineeringTracks } from '../../content/services'
import { submitProjectIntake } from '../../lib/contactApi'
import { Button } from '../ui/Button'
import { CheckboxTile, Input, InputWithIcon, Textarea } from '../ui/Input'
import { Toast } from '../ui/Toast'

const initialState = {
  name: '',
  email: '',
  tracks: ['application'],
  scope: '',
}

export function ProjectIntakeForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [toast, setToast] = useState({ open: false, message: '', variant: 'success' })

  const dismissToast = useCallback(() => {
    setToast((current) => ({ ...current, open: false }))
  }, [])

  function clearError(field) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    clearError(field)
  }

  function toggleTrack(trackId) {
    setForm((current) => {
      const exists = current.tracks.includes(trackId)
      return {
        ...current,
        tracks: exists
          ? current.tracks.filter((id) => id !== trackId)
          : [...current.tracks, trackId],
      }
    })
    clearError('tracks')
  }

  function validate() {
    const next = {}
    const name = form.name.trim()
    const nameWords = name.split(/\s+/).filter(Boolean)
    if (!name) next.name = 'Name / organization is required.'
    else if (name.length < 5 || nameWords.length < 2) {
      next.name = 'Enter at least 2 words and 5 characters.'
    }
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.scope.trim()) next.scope = 'Project scope is required.'
    if (form.tracks.length === 0) next.tracks = 'Select at least one engineering track.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setToast({ open: false, message: '', variant: 'success' })

    try {
      const trackLabels = engineeringTracks
        .filter((track) => form.tracks.includes(track.id))
        .map((track) => track.label)

      await submitProjectIntake({
        name: form.name.trim(),
        email: form.email.trim(),
        tracks: trackLabels,
        scope: form.scope.trim(),
      })

      setStatus('success')
      setToast({
        open: true,
        variant: 'success',
        message:
          'Specifications received. A principal architect will respond within one business day.',
      })
      setForm(initialState)
    } catch (error) {
      setStatus('error')
      setToast({
        open: true,
        variant: 'error',
        message:
          error.message || 'Something went wrong. Please try again or email hello@lavexa.dev.',
      })
    }
  }

  return (
    <>
    <form
      className="flex flex-col gap-6 rounded border border-outline-variant bg-surface-container-lowest p-6 md:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="border-b border-outline-variant pb-4">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Project Intake Specifications
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        <div>
          <Input
            label="Your Name / Organization"
            name="name"
            placeholder="e.g. Marcus Chen — Meridian Pay"
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            autoComplete="organization"
          />
          {errors.name ? (
            <p className="mt-1 font-body text-body-sm text-error">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <InputWithIcon
            label="Email Address"
            name="email"
            type="email"
            icon="mail"
            placeholder="marcus@meridianpay.com"
            inputMode="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            autoComplete="email"
          />
          {errors.email ? (
            <p className="mt-1 font-body text-body-sm text-error">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-on-surface">Primary Engineering Track</span>
        <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
          {engineeringTracks.map((track) => (
            <CheckboxTile
              key={track.id}
              name="tracks"
              value={track.id}
              label={track.label}
              checked={form.tracks.includes(track.id)}
              onChange={() => toggleTrack(track.id)}
            />
          ))}
        </div>
        {errors.tracks ? (
          <p className="font-body text-body-sm text-error">{errors.tracks}</p>
        ) : null}
      </div>

      <div>
        <Textarea
          label="Project Scope & Engineering Requirements"
          name="scope"
          rows={5}
          placeholder="Describe your target architecture, key integrations, compliance needs, and desired launch window..."
          value={form.scope}
          onChange={(event) => updateField('scope', event.target.value)}
        />
        {errors.scope ? (
          <p className="mt-1 font-body text-body-sm text-error">{errors.scope}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-body text-body-sm text-on-surface-variant">
          Reviewed directly by a Principal Architect.
        </span>
        <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? 'Submitting…' : 'Submit Project Specifications'}
        </Button>
      </div>
    </form>

    <Toast
      open={toast.open}
      message={toast.message}
      variant={toast.variant}
      onClose={dismissToast}
    />
    </>
  )
}
