import { createSlice } from '@reduxjs/toolkit'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

const blank = (date) => ({
  id: crypto.randomUUID(),
  date,
  steps: 0,
  sleepHours: 0,
  sleepQuality: 0,
  bedtime: '',
  waterGlasses: 0,
})

const getOrCreate = (state, date) => {
  let log = state.items.find((l) => l.date === date)
  if (!log) {
    state.items.push(blank(date))
    log = state.items[state.items.length - 1]
  }
  return log
}

const logsSlice = createSlice({
  name: 'logs',
  initialState: { items: [] },
  reducers: {
    upsertLog(state, action) {
      const { date, ...fields } = action.payload
      Object.assign(getOrCreate(state, date), fields)
    },
    addWater(state, action) {
      const log = getOrCreate(state, action.payload)
      log.waterGlasses = clamp(log.waterGlasses + 1, 0, 20)
    },
    removeWater(state, action) {
      const log = getOrCreate(state, action.payload)
      log.waterGlasses = clamp(log.waterGlasses - 1, 0, 20)
    },
        // payload: { date, glasses }. Used by the cup buttons to jump to a number
    setWater(state, action) {
      const { date, glasses } = action.payload
      getOrCreate(state, date).waterGlasses = clamp(glasses, 0, 20)
    },
    // payload: { date, steps }
    setSteps(state, action) {
      getOrCreate(state, action.payload.date).steps = action.payload.steps
    },
    // payload: { date, sleepHours, sleepQuality, bedtime }  (one entry per date)
    logSleep(state, action) {
      const { date, sleepHours, sleepQuality, bedtime } = action.payload
      Object.assign(getOrCreate(state, date), { sleepHours, sleepQuality, bedtime })
    },
    // payload: date. Clears only the sleep fields; steps and water stay (one source of truth)
    clearSleep(state, action) {
      const log = state.items.find((l) => l.date === action.payload)
      if (log) Object.assign(log, { sleepHours: 0, sleepQuality: 0, bedtime: '' })
    },
  },
})

export const { upsertLog, addWater, removeWater, setWater, setSteps, logSleep, clearSleep } = logsSlice.actions
export default logsSlice.reducer
