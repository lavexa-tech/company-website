async function submitContactForm(payload, { demoLabel, errorMessage }) {
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.info(`[LAVEXA] ${demoLabel} (demo mode):`, payload)
    return { ok: true, demo: true }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.error || errorMessage)
  }

  return { ok: true, demo: false }
}

export async function submitProjectIntake(payload) {
  return submitContactForm(
    { ...payload, formType: 'project' },
    {
      demoLabel: 'Project intake',
      errorMessage: 'Unable to submit project specifications.',
    },
  )
}

export async function submitInternshipApplication(payload) {
  return submitContactForm(
    { ...payload, formType: 'careers' },
    {
      demoLabel: 'Internship application',
      errorMessage: 'Unable to submit internship application.',
    },
  )
}
