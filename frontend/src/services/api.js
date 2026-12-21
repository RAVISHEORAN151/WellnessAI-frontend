const BASE = import.meta.env.VITE_API_URL || '/api/v1'

export async function api(path, { method = 'GET', body } = {}, retry = true) {
  const isForm = body instanceof FormData
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: 'include',
    headers: body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
    body: body && !isForm ? JSON.stringify(body) : body,
  })

  // access token expired: refresh once, then repeat the request
  if (res.status === 401 && retry && !['/auth/login', '/auth/refresh'].includes(path)) {
    const refreshed = await fetch(`${BASE}/auth/refresh`, { method: 'POST', credentials: 'include' })
    if (refreshed.ok) return api(path, { method, body }, false)
  }

  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.message || 'Request failed')
  return json.data
}