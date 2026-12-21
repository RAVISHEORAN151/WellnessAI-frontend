import { createSlice } from '@reduxjs/toolkit'

export const authInitialState = { isAuthenticated: false, user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState: authInitialState,
  reducers: {
    // payload: the user sent back by the server
    login(state, action) {
      const { name, email } = action.payload
      state.isAuthenticated = true
      state.user = { name, email }
    },
    logout() {
      return authInitialState
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer