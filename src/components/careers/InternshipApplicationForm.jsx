import { useCallback, useEffect, useState } from 'react'
import { careersForm, internshipRoles } from '../../content/careers'
import { site } from '../../content/site'
import { submitInternshipApplication } from '../../lib/contactApi'
import { Button } from '../ui/Button'
import { Input, InputWithIcon, Textarea } from '../ui/Input'
import { Toast } from '../ui/Toast'

const fieldClass =
  'w-full rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant transition-colors duration-state-change focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

const initialState = {
  name: '',
  email: '',
  track: 'web-dev',
  portfolio: '',
  notes: '',
}

export function InternshipApplicationForm({ selectedTrack = 'web-dev' }) {
  const [form, setForm] = useState({ ...initialState, track: selectedTrack })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [toast, setToast] = useState({ open: false, message: '', variant: 'success' })

  const dismissToast = useCallback(() => {
    setToast((current) => ({ ...current, open: false }))
  }, [])

  useEffect(() => {
    if (selectedTrack) {
      setForm((current) => ({ ...current, track: selectedTrack }))
    }
  }, [selectedTrack])

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.track) next.track = 'Select an internship track.'
    if (!form.portfolio.trim()) next.portfolio = 'GitHub or portfolio URL is required.'
    else if (!URL.canParse(form.portfolio.trim())) {
      next.portfolio = 'Enter a valid URL (including https://).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setToast({ open: false, message: '', variant: 'success' })

    try {
      const trackLabel =
        internshipRoles.find((role) => role.id === form.track)?.title || form.track

      await submitInternshipApplication({
        name: form.name.trim(),
        email: form.email.trim(),
        track: trackLabel,
        portfolio: form.portfolio.trim(),
        notes: form.notes.trim(),
      })

      setStatus('success')
      setToast({
        open: true,
        variant: 'success',
        message: 'Application received. Our engineering leads will reply within 3 business days.',
      })
      setForm({ ...initialState, track: selectedTrack || 'web-dev' })
    } catch (error) {
      setStatus('error')
      setToast({
        open: true,
        variant: 'error',
        message:
          error.message ||
          `Something went wrong. Please try again or email ${site.careersEmail}.`,
      })
    }
  }

  return (
    <>
    <form
      className="flex flex-col gap-5 rounded border border-outline-variant bg-surface-container-lowest p-5 md:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        <div>
          <Input
            label="Full Name"
            name="name"
            placeholder="e.g. Aarav Nair"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            autoComplete="name"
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
            placeholder="aarav@university.edu"
            inputMode="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            autoComplete="email"
          />
          {errors.email ? (
            <p className="mt-1 font-body text-body-sm text-error">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        <div>
          <label className="flex flex-col gap-1.5" htmlFor="internship-track">
            <span className="font-label text-label-md text-on-surface">Internship Track</span>
            <select
              id="internship-track"
              name="track"
              value={form.track}
              onChange={(event) =>
                setForm((current) => ({ ...current, track: event.target.value }))
              }
              className={fieldClass}
            >
              {internshipRoles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.title}
                </option>
              ))}
            </select>
          </label>
          {errors.track ? (
            <p className="mt-1 font-body text-body-sm text-error">{errors.track}</p>
          ) : null}
        </div>
        <div>
          <Input
            label="GitHub / Portfolio URL"
            name="portfolio"
            type="url"
            placeholder="https://github.com/username"
            value={form.portfolio}
            onChange={(event) =>
              setForm((current) => ({ ...current, portfolio: event.target.value }))
            }
            autoComplete="url"
          />
          {errors.portfolio ? (
            <p className="mt-1 font-body text-body-sm text-error">{errors.portfolio}</p>
          ) : null}
        </div>
      </div>

      <div>
        <Textarea
          label="Notable Project or Technical Note"
          name="notes"
          rows={4}
          placeholder="Briefly describe a web app, API, or infrastructure setup you built and what you learned..."
          value={form.notes}
          onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-body text-body-sm text-on-surface-variant">{careersForm.replyNote}</span>
        <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? 'Submitting…' : careersForm.submitLabel}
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
