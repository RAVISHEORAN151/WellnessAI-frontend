import { createSlice } from '@reduxjs/toolkit'

export const authInitialState = { isAuthenticated: false, user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState: authInitialState,
  reducers: {
    // payload: { email }. The password is checked in the form and never stored.
    login(state, action) {
      const { email } = action.payload
      state.isAuthenticated = true
      state.user = { name: email.split('@')[0], email }
    },
    logout() {
      return authInitialState
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer