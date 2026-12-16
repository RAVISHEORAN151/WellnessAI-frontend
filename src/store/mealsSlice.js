import { createSlice } from '@reduxjs/toolkit'
import { todayISO } from '../utils/dateUtils'

const mealsSlice = createSlice({
  name: 'meals',
  initialState: { items: [] },   // seed data is loaded in store.js, not here
  reducers: {
    addMeals: {
      reducer(state, action) {
        state.items.push(...action.payload)
      },
      // payload: array of { type, name, calories, protein, carbs, fat }
      prepare(items) {
        const date = todayISO()
        return {
          payload: items.map((item) => ({
            date,
            createdAt: Date.now(),   // Recent activity (page 11) sorts by createdAt
            ...item,
            id: crypto.randomUUID(), // after the spread, so form ids never leak in
          })),
        }
      },
    },
    updateMeal(state, action) {
      const { id, ...changes } = action.payload
      const index = state.items.findIndex((m) => m.id === id)
      if (index !== -1) Object.assign(state.items[index], changes)
    },
    deleteMeal(state, action) {
      state.items = state.items.filter((m) => m.id !== action.payload)
    },
  },
})

export const { addMeals, updateMeal, deleteMeal } = mealsSlice.actions
export default mealsSlice.reducer