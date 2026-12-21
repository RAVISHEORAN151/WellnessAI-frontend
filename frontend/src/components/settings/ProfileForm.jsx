import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { login } from './authSlice'
import api from '../services/api'

export const DEFAULT_TARGETS = {
  steps: 10000,
  sleepHours: 8,
  waterGlasses: 8,
  calories: 2200,
  exerciseMin: 45,
}

// Sends name, role and photo to the server, then returns the saved user
export const saveProfile = createAsyncThunk(
  'settings/saveProfile',
  async ({ profileName, role, avatar }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch('/users/profile', {
        profileName,
        role,
        avatar,
      })
      // If your API wraps the response, use data.data instead
      return data
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Could not save profile'
      )
    }
  }
)

const settingsSlice = createSlice({
  name: 'settings',

  initialState: {
    profileName: '',
    avatar: '',
    role: '',
    targets: { ...DEFAULT_TARGETS },
    saving: false,
  },

  reducers: {
    updateTargets(state, action) {
      state.targets = { ...state.targets, ...action.payload }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login, (state, action) => {
        if (!state.profileName) {
          state.profileName = action.payload.email.split('@')[0]
        }
      })
      .addCase(saveProfile.pending, (state) => {
        state.saving = true
      })
      .addCase(saveProfile.fulfilled, (state, action) => {
        const { profileName, role, avatar } = action.payload
        state.saving = false
        state.profileName = profileName ?? ''
        state.role = role ?? ''
        state.avatar = avatar ?? ''
      })
      .addCase(saveProfile.rejected, (state) => {
        state.saving = false
      })
  },
})

export const { updateTargets } = settingsSlice.actions

export default settingsSlice.reducer