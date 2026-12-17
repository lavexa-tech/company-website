export async function submitProjectIntake(payload) {
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.info('[LAVEXA] Project intake (demo mode):', payload)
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
    throw new Error(data.error || 'Unable to submit project specifications.')
  }

  return { ok: true, demo: false }
}
