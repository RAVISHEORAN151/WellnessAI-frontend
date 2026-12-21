import { createSelector } from '@reduxjs/toolkit'
import { todayISO, lastNDays, formatShortDate } from '../utils/dateUtils'
import { average, percent, streak } from '../utils/calc'
import { GOAL_STATUS, GOAL_METRICS, MEAL_TYPES } from '../utils/constants'



export const selectAllLogs = (state) => state.logs.items
export const selectAllWorkouts = (state) => state.workouts.items
export const selectAllMeals = (state) => state.meals.items
export const selectAllGoals = (state) => state.goals.items
export const selectTargets = (state) => state.settings.targets

// a string, so a new day makes every selector that uses it recompute
const selectToday = () => todayISO()

// internal aliases used by other selectors
const selectLogs = selectAllLogs
const selectWorkouts = selectAllWorkouts
const selectMeals = selectAllMeals
const selectGoals = selectAllGoals


export const selectTodayLog = createSelector(
  [selectLogs, selectToday],
  (logs, today) =>
    logs.find((log) => log.date === today) || {
      date: today,
      steps: 0,
      sleepHours: 0,
      sleepQuality: 0,
      waterGlasses: 0,
    }
)



export const selectTodayMeals = createSelector(
  [selectMeals, selectToday],
  (meals, today) => meals.filter((meal) => meal.date === today)
)



export const selectCaloriesByMealType = createSelector([selectTodayMeals], (meals) => {
  const result = Object.fromEntries(MEAL_TYPES.map((t) => [t, 0]))

  meals.forEach((meal) => {
    if (result[meal.type] !== undefined) {
      result[meal.type] += Number(meal.calories) || 0
    }
  })

  return result
})



export const selectTodayMacros = createSelector([selectTodayMeals], (meals) =>
  meals.reduce(
    (total, meal) => ({
      protein: total.protein + (Number(meal.protein) || 0),
      carbs: total.carbs + (Number(meal.carbs) || 0),
      fat: total.fat + (Number(meal.fat) || 0),
    }),
    { protein: 0, carbs: 0, fat: 0 }
  )
)


const selectTodayWorkouts = createSelector(
  [selectWorkouts, selectToday],
  (workouts, today) => workouts.filter((workout) => workout.date === today)
)

export const selectRecentWorkouts = createSelector([selectWorkouts], (workouts) =>
  [...workouts]
    .sort((a, b) => b.date.localeCompare(a.date) || (new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)))
    .slice(0, 5)
)


export const selectTodayStats = createSelector(
  [selectTodayLog, selectTodayMeals, selectTodayWorkouts],
  (log, meals, workouts) => {
    const calories = meals.reduce((total, meal) => total + (Number(meal.calories) || 0), 0)
    const exerciseMin = workouts.reduce((total, workout) => total + (Number(workout.minutes) || 0), 0)

    return {
      steps: Number(log.steps) || 0,
      sleepHours: Number(log.sleepHours) || 0,
      waterGlasses: Number(log.waterGlasses) || 0,
      calories,
      exerciseMin,
    }
  }
)

// ==========================================
// 8. LAST 7 DAYS
// ==========================================

export const selectLast7Days = createSelector(
  [selectLogs, selectWorkouts, selectToday],
  (logs, workouts) =>
    lastNDays(7).map((date) => {
      const log = logs.find((item) => item.date === date)

      const exerciseMin = workouts
        .filter((workout) => workout.date === date)
        .reduce((total, workout) => total + (Number(workout.minutes) || 0), 0)

      return {
        date,
        label: formatShortDate(date), // x-axis text used by both charts
        steps: Number(log?.steps) || 0,
        sleepHours: Number(log?.sleepHours) || 0,
        waterGlasses: Number(log?.waterGlasses) || 0,
        exerciseMin,
      }
    })
)

// ==========================================
// 9. DAY 5: GOALS AND STREAKS
// ==========================================

// derived, never stored: change a target and every goal updates with no extra code
export const selectGoalsWithProgress = createSelector(
  [selectGoals, selectTodayStats],
  (goals, stats) =>
    goals.map((g) => {
      const value = stats[g.metric] ?? 0
      const pct = percent(value, g.target) // 0 to 100, divide-by-zero safe
      const status =
        pct >= 100
          ? GOAL_STATUS.COMPLETED
          : pct < 40
            ? GOAL_STATUS.NEEDS_ATTENTION
            : GOAL_STATUS.IN_PROGRESS
      return { ...g, value, pct, status }
    })
)

// last 60 days with one row per day (missing days count as 0, so a gap breaks a streak)
export const selectDailyStats = createSelector(
  [selectLogs, selectWorkouts, selectToday],
  (logs, workouts) => {
    const logByDate = new Map(logs.map((l) => [l.date, l]))
    const exerciseByDate = new Map()
    workouts.forEach((w) =>
      exerciseByDate.set(w.date, (exerciseByDate.get(w.date) ?? 0) + (Number(w.minutes) || 0))
    )
    return lastNDays(60).map((date) => {
      const l = logByDate.get(date)
      return {
        date,
        steps: l?.steps ?? 0,
        sleepHours: l?.sleepHours ?? 0,
        waterGlasses: l?.waterGlasses ?? 0,
        exerciseMin: exerciseByDate.get(date) ?? 0,
      }
    })
  }
)

const weekdayShort = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short' })

// one cached selector per metric, so useSelector(selectStreak('steps')) keeps a stable reference
const streakSelectors = {}
export const selectStreak = (metric) => {
  if (!streakSelectors[metric]) {
    streakSelectors[metric] = createSelector(
      [selectDailyStats, selectGoals, selectTargets],
      (days, goals, targets) => {
        const target = goals.find((g) => g.metric === metric)?.target ?? targets[metric]
        const { current, best } = streak(days, metric, target)
        const last7 = days.slice(-7).map((d) => ({
          date: d.date,
          label: weekdayShort(d.date),
          met: target > 0 && d[metric] >= target,
        }))
        return { current, best, target, last7 }
      }
    )
  }
  return streakSelectors[metric]
}

// the longest current streak among the metrics that have a goal (for the Dashboard badge)
export const selectTopStreak = createSelector(
  [selectDailyStats, selectGoals],
  (days, goals) => {
    let top = { metric: null, current: 0, best: 0 }
    const seen = new Set()
    goals.forEach((g) => {
      if (seen.has(g.metric)) return
      seen.add(g.metric)
      const s = streak(days, g.metric, g.target)
      if (top.metric === null || s.current > top.current) top = { metric: g.metric, ...s }
    })
    return top
  }
)

// ==========================================
// 10. DAY 6: ASSISTANT
// ==========================================

const round1 = (n) => Math.round(n * 10) / 10
const selectProfileName = (state) => state.settings.profileName

// averages for the last 7 days and the change vs the 7 days before
export const selectWeeklySummary = createSelector(
  [selectLogs, selectWorkouts, selectTargets, selectToday],
  (logs, workouts, targets) => {
    const days = lastNDays(14)
    const lastWeek = days.slice(0, 7)
    const thisWeek = days.slice(7)
    const logByDate = new Map(logs.map((l) => [l.date, l]))

    const values = (dates, key) => dates.map((d) => Number(logByDate.get(d)?.[key]) || 0)
    const avgAll = (dates, key) => average(values(dates, key))
    const avgLogged = (dates, key) => average(values(dates, key).filter((v) => v > 0)) // skip unlogged days
    const minutes = (dates) =>
      workouts
        .filter((w) => dates.includes(w.date))
        .reduce((total, w) => total + (Number(w.minutes) || 0), 0)
    const change = (now, before) => (before > 0 ? Math.round(((now - before) / before) * 100) : null)

    const avg = {
      steps: Math.round(avgAll(thisWeek, 'steps')),
      sleepHours: round1(avgLogged(thisWeek, 'sleepHours')),
      waterGlasses: round1(avgAll(thisWeek, 'waterGlasses')),
      exerciseMin: Math.round(minutes(thisWeek) / 7),
    }

    // one row per goal-able metric: how close the weekly average is to the target
    const habits = GOAL_METRICS.map(({ key, label, unit }) => {
      const target = targets[key] ?? 0
      return {
        key,
        label,
        unit,
        avg: avg[key],
        target,
        pct: target > 0 ? Math.round((avg[key] / target) * 100) : 0,
      }
    })
    const weakest = habits
      .filter((h) => h.target > 0)
      .reduce((min, h) => (min === null || h.pct < min.pct ? h : min), null)

    return {
      avg,
      habits,
      weakest,
      activeMinutes: minutes(thisWeek),
      stepsChangePct: change(avgAll(thisWeek, 'steps'), avgAll(lastWeek, 'steps')),
    }
  }
)

// everything the assistant may look at, in one plain object (easy to send to a real backend later)
export const selectAssistantContext = createSelector(
  [selectWeeklySummary, selectGoalsWithProgress, selectTodayStats, selectTargets, selectProfileName],
  (summary, goals, stats, targets, name) => ({ summary, goals, stats, targets, name })
)