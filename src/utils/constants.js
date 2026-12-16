export const METRICS = [
  { key: 'steps',         label: 'Steps',    unit: '',        color: 'steps' },
  { key: 'sleepHours',    label: 'Sleep',    unit: 'h',       color: 'sleep' },
  { key: 'waterGlasses',  label: 'Water',    unit: 'glasses', color: 'water' },
  { key: 'calories',      label: 'Calories', unit: 'kcal',    color: 'calories' },
  { key: 'exerciseMin',   label: 'Exercise', unit: 'min',     color: 'exercise' },
]

import {
  faHeartPulse,
  faBed,
  faComments,
  faSliders,
  faPlateWheat,
  faPersonBiking,
  faFlagCheckered,
} from '@fortawesome/free-solid-svg-icons'



export const NAV_ITEMS = [
  { to: '/',          label: 'Dashboard',  icon: faHeartPulse, end: true },
  { to: '/activity',  label: 'Activity',   icon: faPersonBiking },
  { to: '/sleep',     label: 'Sleep',      icon: faBed },
  { to: '/nutrition', label: 'Nutrition',  icon: faPlateWheat },
  { to: '/assistant', label: 'AI Assistant', icon: faComments },
  { to: '/goals',     label: 'Goals',      icon: faFlagCheckered },
  { to: '/settings',  label: 'Settings',   icon: faSliders },
]


export const WORKOUT_TYPES = ['Walk', 'Run', 'Gym', 'Yoga', 'Cycling']
export const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']
export const MACROS = [
  { key: 'protein', label: 'Protein', goal: 110, color: 'steps' },
  { key: 'carbs',   label: 'Carbs',   goal: 275, color: 'calories' },
  { key: 'fat',     label: 'Fat',     goal: 70,  color: 'sleep' },
]

// ---- Day 5: goals ----
export const GOAL_METRICS = [
  { key: 'steps',        label: 'Steps',    unit: 'steps',   color: 'steps' },
  { key: 'sleepHours',   label: 'Sleep',    unit: 'hours',   color: 'sleep' },
  { key: 'waterGlasses', label: 'Water',    unit: 'glasses', color: 'water' },
  { key: 'exerciseMin',  label: 'Exercise', unit: 'min',     color: 'exercise' },
]   // calories is a limit, not a goal to reach

export const GOAL_METRIC_BY_KEY = Object.fromEntries(GOAL_METRICS.map((m) => [m.key, m]))

// UI text lives here, never in the stored data
export const GOAL_STATUS = {
  COMPLETED: 'Completed',
  IN_PROGRESS: 'In progress',
  NEEDS_ATTENTION: 'Needs attention',
}

export const GOAL_FILTERS = [
  { value: 'all', label: 'All' },
  { value: GOAL_STATUS.IN_PROGRESS, label: GOAL_STATUS.IN_PROGRESS },
  { value: GOAL_STATUS.COMPLETED, label: GOAL_STATUS.COMPLETED },
  { value: GOAL_STATUS.NEEDS_ATTENTION, label: GOAL_STATUS.NEEDS_ATTENTION },
]

export const goalTitle = (metric, target) => {
  const n = Number(target).toLocaleString('en-IN')
  switch (metric) {
    case 'steps':        return `Walk ${n} steps`
    case 'sleepHours':   return `Sleep ${n} hours`
    case 'waterGlasses': return `Drink ${n} glasses of water`
    case 'exerciseMin':  return `Exercise ${n} minutes`
    default:             return `Reach ${n}`
  }
}

export const ASSISTANT_SUGGESTIONS = [
  'How was my sleep?',
  'Am I hitting my goals?',
  'Make a weekly plan',
]