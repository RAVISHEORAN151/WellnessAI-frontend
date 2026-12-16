// The ONLY file that talks to the AI backend.
const BASE = import.meta.env.VITE_API_URL

const NOT_CONNECTED = 'The AI assistant is not connected yet.'
const UNREACHABLE = 'The assistant could not be reached. Please try again.'

async function request(path, options = {}) {
  if (!BASE) throw new Error(NOT_CONNECTED)

  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error(UNREACHABLE)
  }
  if (!res.ok) throw new Error(UNREACHABLE)
  return res.json()
}

// returns a string
export async function reply(text) {
  const data = await request('/assistant/reply', {
    method: 'POST',
    body: JSON.stringify({ text }),
  })
  return data.text
}

// returns a string
export async function generateInsight() {
  const data = await request('/assistant/insight')
  return data.text
}

// returns [{ day, activity, tip }]
export async function generateWeeklyPlan() {
  const data = await request('/assistant/plan')
  return data.items
}