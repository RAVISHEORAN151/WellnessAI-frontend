/* eslint-disable react-refresh/only-export-components */
// router.jsx
import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register' // new
import NotFound from './pages/NotFound'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Activity = lazy(() => import('./pages/Activity'))
const Sleep = lazy(() => import('./pages/Sleep'))
const Nutrition = lazy(() => import('./pages/Nutrition'))
const Goals = lazy(() => import('./pages/Goals'))
const Assistant = lazy(() => import('./pages/Assistant'))
const Settings = lazy(() => import('./pages/Settings'))

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> }, // new
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'activity', element: <Activity /> },
      { path: 'sleep', element: <Sleep /> },
      { path: 'nutrition', element: <Nutrition /> },
      { path: 'goals', element: <Goals /> },
      { path: 'assistant', element: <Assistant /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])