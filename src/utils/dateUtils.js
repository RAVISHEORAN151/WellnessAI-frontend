export const todayISO = () => new Date().toLocaleDateString('en-CA')

// oldest -> newest, ending today: lastNDays(3) = ['2026-12-12', '2026-12-13', '2026-12-14']
export const lastNDays = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (n - 1 - i))
    return d.toLocaleDateString('en-CA')
  })

export const formatDate = (iso, locale = 'en-IN') => {
  return new Date(iso + 'T00:00:00').toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export const formatShortDate = (iso, locale = 'en-IN') => {
  return new Date(iso + 'T00:00:00').toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
  })
}

export const formatTime = (timestamp, locale = 'en-IN') => {
  return new Date(timestamp).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}