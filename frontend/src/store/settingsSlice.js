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

  initialState: {
    profileName: '',
    avatar: '',
    role: '',
    targets: { ...DEFAULT_TARGETS },
  },

  reducers: {
    updateProfile(state, action) {
      state.profileName = action.payload.profileName

      if (action.payload.avatar !== undefined) {
        state.avatar = action.payload.avatar
      }
    },

    updateRole(state, action) {
      state.role = action.payload
    },

    updateTargets(state, action) {
      state.targets = { ...state.targets, ...action.payload }
    },
  },

  extraReducers: (builder) => {
    builder.addCase(login, (state, action) => {
      if (!state.profileName) {
        state.profileName = action.payload.email.split('@')[0]
      }
    })
  },
})

export const { updateProfile, updateRole, updateTargets } = settingsSlice.actions

export default settingsSlice.reducer