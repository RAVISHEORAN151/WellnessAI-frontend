import { createAction, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { api } from '../services/api'
import { login, logout } from './authSlice'
import { upsertLog, addWater, removeWater, setWater, setSteps, logSleep, clearSleep } from './logsSlice'
import { addWorkout, updateWorkout, deleteWorkout } from './workoutsSlice'
import { addMeals, updateMeal, deleteMeal } from './mealsSlice'
import { addGoal, updateGoal, deleteGoal } from './goalsSlice'
import { updateProfile, updateTargets } from './settingsSlice'
import { chatInitialState, clearChat } from './chatSlice'
import { resetDemoData } from './actions'

export const hydrate = createAction('app/hydrate')

const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]))
const WORKOUT = ['type', 'minutes', 'date', 'notes', 'calories']
const MEAL = ['type', 'name', 'calories', 'protein', 'carbs', 'fat', 'date']
const GOAL = ['title', 'metric', 'target']
const withTime = (list) => list.map((x) => ({ ...x, createdAt: Date.parse(x.createdAt) }))

// read everything for the logged-in user into the store
export async function loadData(dispatch) {
  const [user, logs, workouts, meals, goals, messages] = await Promise.all(
    ['/users/me', '/logs', '/workouts', '/meals', '/goals', '/assistant/history'].map((p) => api(p))
  )

  dispatch(hydrate({
    logs: { items: logs },
    workouts: { items: withTime(workouts) },
    meals: { items: withTime(meals) },
    goals: { items: withTime(goals) },
    settings: {
      profileName: user.profileName || user.name,
      role: user.role,
      work: user.work,
      avatar: user.avatar,
      targets: user.targets,
    },
    chat: { ...chatInitialState, messages: withTime(messages) },
  }))
}

export const sync = createListenerMiddleware()

// send a store action to the API; on failure, reload so the screen matches the database
const on = (matcher, request, reload = false) =>
  sync.startListening({
    matcher,
    effect: async (action, { dispatch, getState }) => {
      try {
        await request(action, getState())
        if (reload) await loadData(dispatch)
      } catch (err) {
        window.alert(err.message)
        await loadData(dispatch).catch(() => {})
      }
    },
  })

const send = (path, method, body) => api(path, { method, body })
const logFor = (state, date) => state.logs.items.find((l) => l.date === date)

// daily logs
on(isAnyOf(addWater, removeWater, setWater), ({ payload }, state) => {
  const date = payload.date ?? payload
  return send(`/logs/${date}/water`, 'PUT', { glasses: logFor(state, date).waterGlasses })
})
on(isAnyOf(setSteps), ({ payload }) =>
  send(`/logs/${payload.date}/steps`, 'PUT', { steps: payload.steps }))
on(isAnyOf(logSleep), ({ payload }) =>
  send(`/logs/${payload.date}/sleep`, 'PUT', pick(payload, ['sleepHours', 'sleepQuality', 'bedtime'])))
on(isAnyOf(clearSleep), ({ payload }) => send(`/logs/${payload}/sleep`, 'DELETE'))
on(isAnyOf(upsertLog), ({ payload }) =>
  send(`/logs/${payload.date}`, 'PUT',
    pick(payload, ['steps', 'waterGlasses', 'sleepHours', 'sleepQuality', 'bedtime'])))

// workouts, meals, goals (adding reloads, to get the database id)
on(isAnyOf(addWorkout), ({ payload }) => send('/workouts', 'POST', pick(payload, WORKOUT)), true)
on(isAnyOf(updateWorkout), ({ payload }) =>
  send(`/workouts/${payload.id}`, 'PATCH', pick(payload, WORKOUT)))
on(isAnyOf(deleteWorkout), ({ payload }) => send(`/workouts/${payload}`, 'DELETE'))

on(isAnyOf(addMeals), ({ payload }) => send('/meals', 'POST', payload.map((m) => pick(m, MEAL))), true)
on(isAnyOf(updateMeal), ({ payload }) => send(`/meals/${payload.id}`, 'PATCH', pick(payload, MEAL)))
on(isAnyOf(deleteMeal), ({ payload }) => send(`/meals/${payload}`, 'DELETE'))

on(isAnyOf(addGoal), ({ payload }) => send('/goals', 'POST', pick(payload, GOAL)), true)
on(isAnyOf(updateGoal), ({ payload }) => send(`/goals/${payload.id}`, 'PATCH', pick(payload, GOAL)))
on(isAnyOf(deleteGoal), ({ payload }) => send(`/goals/${payload}`, 'DELETE'))

// settings
on(isAnyOf(updateTargets), ({ payload }) => send('/users/me/targets', 'PATCH', payload))
on(isAnyOf(updateProfile), async ({ payload }) => {
  await send('/users/me', 'PATCH', pick(payload, ['profileName', 'role', 'work']))
  if (payload.avatar?.startsWith('data:')) {
    const form = new FormData()
    form.append('avatar', await (await fetch(payload.avatar)).blob(), 'avatar.jpg')
    await send('/users/me/avatar', 'POST', form)
  }
})

// chat, logout, reset
on(isAnyOf(clearChat), () => send('/assistant/history', 'DELETE'))
on(isAnyOf(logout), () => send('/auth/logout', 'POST'))
on(isAnyOf(resetDemoData), async () => {
  await send('/data/reset', 'DELETE')
  await send('/data/demo', 'POST')
}, true)

// after a page refresh, the cookie can restore the session
export async function restoreSession(dispatch) {
  try {
    const user = await api('/auth/me')
    dispatch(login(user))
    await loadData(dispatch)
  } catch {
    // not logged in
  }
}