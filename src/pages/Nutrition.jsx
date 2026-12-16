import { useCallback, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CalorieDonut from '../components/nutrition/CalorieDonut'
import MacroBars from '../components/nutrition/MacroBars'
import WaterTracker from '../components/nutrition/WaterTracker'
import MealSection from '../components/nutrition/MealSection'
import MealForm from '../components/nutrition/MealForm'
import Modal from '../components/ui/Modal'
import { deleteMeal } from '../store/mealsSlice'
import {
  selectTodayMeals,
  selectCaloriesByMealType,
  selectTodayMacros,
  selectTodayStats,
  selectTargets,
} from '../store/selectors'
import { MEAL_TYPES } from '../utils/constants'

export default function Nutrition() {
  const dispatch = useDispatch()
  const meals = useSelector(selectTodayMeals)
  const byType = useSelector(selectCaloriesByMealType)
  const macros = useSelector(selectTodayMacros)
  const { calories } = useSelector(selectTodayStats)
  const goal = useSelector(selectTargets).calories

  const [formType, setFormType] = useState(null) // null = modal closed

  const grouped = useMemo(
    () => Object.fromEntries(MEAL_TYPES.map((t) => [t, meals.filter((m) => m.type === t)])),
    [meals]
  )
  const handleAdd = useCallback((type) => setFormType(type), [])
  const handleDelete = useCallback((id) => dispatch(deleteMeal(id)), [dispatch])

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="min-w-0 [&>*]:h-full">
          <CalorieDonut consumed={calories} goal={goal} />
        </div>
        <div className="min-w-0 [&>*]:h-full">
          <MacroBars macros={macros} />
        </div>
        <div className="min-w-0 [&>*]:h-full">
          <WaterTracker />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {MEAL_TYPES.map((t) => (
          <MealSection
            key={t}
            type={t}
            items={grouped[t]}
            total={byType[t]}
            onAdd={handleAdd}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <Modal open={formType !== null} onClose={() => setFormType(null)} title="Add meal">
        {formType && <MealForm defaultType={formType} onDone={() => setFormType(null)} />}
      </Modal>
    </div>
  )
}