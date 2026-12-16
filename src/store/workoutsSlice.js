import { createSlice } from '@reduxjs/toolkit'

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState: { items: [] },
  reducers: {
    addWorkout: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      // prepare runs BEFORE the reducer: the right place for random ids and timestamps
      prepare(workout) {
        return { payload: { id: crypto.randomUUID(), createdAt: Date.now(), notes: '', ...workout } }
      },
    },
    // payload: { id, ...changed fields }. The id never changes.
    updateWorkout(state, action) {
      const { id, ...changes } = action.payload
      const index = state.items.findIndex((w) => w.id === id)     // ===, never =
      if (index !== -1) Object.assign(state.items[index], changes)
    },
    deleteWorkout(state, action) {
      state.items = state.items.filter((w) => w.id !== action.payload)
    },
  },
})

export const { addWorkout, updateWorkout, deleteWorkout } = workoutsSlice.actions
export default workoutsSlice.reducer