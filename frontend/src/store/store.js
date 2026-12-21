import { combineReducers, configureStore } from '@reduxjs/toolkit'
import logsReducer from './logsSlice'
import workoutsReducer from './workoutsSlice'
import settingsReducer from './settingsSlice'
import mealsReducer from './mealsSlice'
import goalsReducer from './goalsSlice'
import chatReducer from './chatSlice'
import authReducer from './authSlice'
import { resetDemoData } from './actions'
import { hydrate, sync } from './sync'

const appReducer = combineReducers({
  logs: logsReducer,
  workouts: workoutsReducer,
  meals: mealsReducer,
  settings: settingsReducer,
  goals: goalsReducer,
  chat: chatReducer,
  auth: authReducer,
})

// "Reset": clear every data slice but keep the user signed in
const rootReducer = (state, action) => {
  if (resetDemoData.match(action)) {
    state = { auth: state?.auth }   // other slices become undefined, so they fall back to their initialState
  }
  if (hydrate.match(action)) state = { ...state, ...action.payload }   // data from the backend
  return appReducer(state, action)
}

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefault) => getDefault().prepend(sync.middleware),
})