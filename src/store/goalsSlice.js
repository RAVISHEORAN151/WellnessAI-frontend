import { createSlice } from '@reduxjs/toolkit'

const goalsSlice = createSlice({
  name: 'goals',
  initialState: { items: [] },
  reducers: {
    addGoal: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      // store only the 5 fields of the data model. pct and status are derived, never stored.
      prepare({ title, metric, target }) {
        return { payload: { id: crypto.randomUUID(), title, metric, target, createdAt: Date.now() } }
      },
    },
    // payload: { id, ...changed fields }
    updateGoal(state, action) {
      const { id, ...changes } = action.payload
      const goal = state.items.find((g) => g.id === id)
      if (goal) Object.assign(goal, changes)
    },
    deleteGoal(state, action) {
      state.items = state.items.filter((g) => g.id !== action.payload)
    },
  },
})

export const { addGoal, updateGoal, deleteGoal } = goalsSlice.actions
export default goalsSlice.reducer