import { createSlice } from '@reduxjs/toolkit'
import { login } from './authSlice'

export const DEFAULT_TARGETS = {
  steps: 10000,
  sleepHours: 8,
  waterGlasses: 8,
  calories: 2200,
  exerciseMin: 45,
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState: { profileName: '', avatar: '', targets: { ...DEFAULT_TARGETS } },
  reducers: {
    // payload: { profileName, avatar? }
    updateProfile(state, action) {
      state.profileName = action.payload.profileName
      if (action.payload.avatar !== undefined) state.avatar = action.payload.avatar
    },
    // payload: { steps, sleepHours, waterGlasses, calories, exerciseMin }
    updateTargets(state, action) {
      state.targets = { ...state.targets, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    // first login: use the part of the email before @ as the display name
    builder.addCase(login, (state, action) => {
      if (!state.profileName) state.profileName = action.payload.email.split('@')[0]
    })
  },
})

export const { updateProfile, updateTargets } = settingsSlice.actions
export default settingsSlice.reducer