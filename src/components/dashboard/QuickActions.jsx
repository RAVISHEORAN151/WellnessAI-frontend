
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  ChevronRight,
  Droplets,
  Dumbbell,
  Utensils,
  Plus,
} from 'lucide-react'

import Card from '../ui/Card'
import WorkoutModal from '../activity/WorkoutModal'
import MealForm from '../nutrition/MealForm'
import useToast from '../../hooks/useToast'
import { addWater } from '../../store/logsSlice'
import { selectTargets, selectTodayStats } from '../../store/selectors'
import { todayISO } from '../../utils/dateUtils'

const row =
  'group flex min-h-20 flex-1 w-full items-center gap-3 px-4 py-3.5 text-left transition-all duration-300'
export default function QuickActions() {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  const { waterGlasses } = useSelector(selectTodayStats)
  const target = useSelector(selectTargets).waterGlasses

  const [workoutOpen, setWorkoutOpen] = useState(false)
  const [mealOpen, setMealOpen] = useState(false)

  const logWater = () => {
    dispatch(addWater(todayISO()))
    showToast('Water logged')
  }

  return (
    <Card className="flex h-full flex-col">
      <div className="m-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Quick actions</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Log your daily habits in one tap
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
          {waterGlasses}/{target}
        </span>
      </div>

      <div className="mx-4 mb-4 flex flex-1 flex-col justify-evenly overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-card-dark">

        {/* Water */}
        <button
          type="button"
          onClick={logWater}
          className={`${row} bg-linear-to-r from-emerald-500 via-emerald-500 to-teal-600 text-white hover:brightness-105 active:brightness-95`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/20">
            <Droplets size={18} />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Log water</span>
            <span className="mt-0.5 block text-xs text-white/75">
              {waterGlasses} of {target} glasses today
            </span>
          </span>

          <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
            +1
          </span>
        </button>

       
        <button
          type="button"
          onClick={() => setWorkoutOpen(true)}
          className={`${row} border-t border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-transparent dark:text-slate-200 dark:hover:bg-white/5`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
            <Dumbbell size={18} />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Log workout</span>
            <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
              Record a training session
            </span>
          </span>

          <ChevronRight
            size={17}
            className="shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>

       
        <button
          type="button"
          onClick={() => setMealOpen(true)}
          className={`${row} rounded-b-2xl border-t border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-transparent dark:text-slate-200 dark:hover:bg-white/5`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
            <Utensils size={18} />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Add meal</span>
            <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
              Track your food and nutrition
            </span>
          </span>

          <Plus
            size={18}
            className="text-emerald-500 transition-transform group-hover:rotate-90"
          />
        </button>
      </div>

    
      <WorkoutModal
        open={workoutOpen}
        onClose={() => setWorkoutOpen(false)}
      />

      {/* Meal Modal */}
      {mealOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-card-dark">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Add a meal</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Enter your food and nutritional details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMealOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-white/10"
                aria-label="Close meal form"
              >
                ✕
              </button>
            </div>

            <MealForm onDone={() => setMealOpen(false)} />
          </div>
        </div>
      )}
    </Card>
  )
}
