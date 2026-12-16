export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

export const percent = (value, target) =>
  target ? clamp(Math.round((value / target) * 100), 0, 100) : 0   // guards divide by 0

export const average = (list) =>
  list.length ? list.reduce((sum, n) => sum + n, 0) / list.length : 0


const KCAL_PER_MIN = { Walk: 4.5, Run: 10, Gym: 7, Yoga: 3.5, Cycling: 7.5 }
export const estimateCalories = (type, minutes) => Math.round((KCAL_PER_MIN[type] ?? 5) * minutes)


export function averageBedtime(times) {
  const mins = times.filter(Boolean).map((t) => {
    const [h, m] = t.split(':').map(Number)
    const total = h * 60 + m
    return total < 12 * 60 ? total + 24 * 60 : total
  })
  if (mins.length === 0) return null
  const avg = Math.round(average(mins)) % (24 * 60)
  return `${String(Math.floor(avg / 60)).padStart(2, '0')}:${String(avg % 60).padStart(2, '0')}`
}

export function formatClock(time) {
  if (!time) return '-'
  const [h, m] = time.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`
}

export const sumBy = (list, key) => list.reduce((t, x) => t + (Number(x[key]) || 0), 0)





export function streak(days, metric, target) {
  if (!target || target <= 0 || days.length === 0) return { current: 0, best: 0 }

  const met = days.map((d) => (d[metric] ?? 0) >= target)

  let best = 0
  let run = 0
  for (const ok of met) {
    run = ok ? run + 1 : 0
    if (run > best) best = run
  }

  let i = met.length - 1
  if (!met[i]) i -= 1                       // today is not done yet: start from yesterday
  let current = 0
  while (i >= 0 && met[i]) {
    current += 1
    i -= 1
  }
  return { current, best }
}

