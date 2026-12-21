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
    // Saves name, role and photo together
    updateProfile(state, action) {
      const { profileName, role, avatar } = action.payload

      state.profileName = profileName
      state.role = role ?? ''

      if (avatar !== undefined) {
        state.avatar = avatar
      }
    },

    updateTargets(state, action) {
      state.targets = { ...state.targets, ...action.payload }
    },
  },

  extraReducers: (builder) => {
    // First login: use the part of the email before @ as the name
    builder.addCase(login, (state, action) => {
      if (!state.profileName) {
        state.profileName = action.payload.email.split('@')[0]
      }
    })
  },
})

export const { updateProfile, updateTargets } = settingsSlice.actions

export default settingsSlice.reducer