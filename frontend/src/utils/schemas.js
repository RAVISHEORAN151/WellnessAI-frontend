import { z } from 'zod'
import { WORKOUT_TYPES } from './constants'
import { todayISO } from './dateUtils'
import { GOAL_METRICS } from './constants'

const numberField = ({ label, min, max, unit = '', whole = false, half = false }) =>
  z
    .string()
    .trim()
    .min(1, `Enter ${label}`)
    .refine((v) => !Number.isNaN(Number(v)), 'Enter a number')
    .transform(Number)
    .pipe(
      z
        .number()
        .min(min, `At least ${min}${unit}`)
        .max(max, `At most ${max}${unit}`)
        .refine((n) => !whole || Number.isInteger(n), 'Whole numbers only')
        .refine((n) => !half || Number.isInteger(n * 2), 'Use steps of 0.5')
    )

const dateField = z
  .string()
  .min(1, 'Pick a date')
  .refine((d) => d <= todayISO(), 'Future dates are not allowed')   // "YYYY-MM-DD" compares as text

export const workoutSchema = z.object({
  type: z.enum(WORKOUT_TYPES),
  minutes: numberField({ label: 'minutes', min: 5, max: 300, unit: ' minutes', whole: true }),
  date: dateField,
  notes: z.string().max(120, 'At most 120 characters'),
})

export const stepsSchema = z.object({
  steps: numberField({ label: 'steps', min: 0, max: 100000, whole: true }),
})

export const sleepSchema = z.object({
  date: dateField,
  sleepHours: numberField({ label: 'hours', min: 0.5, max: 24, unit: ' hours', half: true }),
  sleepQuality: numberField({ label: 'a quality', min: 1, max: 5, whole: true }),
  bedtime: z.string().regex(/^\d{2}:\d{2}$/, 'Pick a bedtime'),
})

const GOAL_LIMITS = { steps: 100000, sleepHours: 24, waterGlasses: 20, exerciseMin: 600 }

export const goalSchema = z
  .object({
    metric: z.enum(GOAL_METRICS.map((m) => m.key)),
    target: z
      .string()
      .trim()
      .min(1, 'Enter a target')
      .refine((v) => !Number.isNaN(Number(v)), 'Enter a number')
      .transform(Number)
      .pipe(z.number().gt(0, 'Must be greater than 0')),
    title: z.string().trim().min(1, 'Enter a title').max(60, 'At most 60 characters'),
  })
  .superRefine((v, ctx) => {
    const max = GOAL_LIMITS[v.metric]
    if (v.target > max) {
      ctx.addIssue({ code: 'custom', path: ['target'], message: `At most ${max}` })
    }
    const half = v.metric === 'sleepHours'
    if (!half && !Number.isInteger(v.target)) {
      ctx.addIssue({ code: 'custom', path: ['target'], message: 'Whole numbers only' })
    }
    if (half && !Number.isInteger(v.target * 2)) {
      ctx.addIssue({ code: 'custom', path: ['target'], message: 'Use steps of 0.5' })
    }
  })