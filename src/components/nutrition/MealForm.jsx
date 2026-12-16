
import { useMemo, useReducer, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Trash2, Plus } from 'lucide-react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { addMeals } from '../../store/mealsSlice'
import { MEAL_TYPES } from '../../utils/constants'
import { sumBy } from '../../utils/calc'
import useToast from '../../hooks/useToast'

function mealReducer(state, action) {
  switch (action.type) {
    case 'set_type':
      return { ...state, mealType: action.value }

    case 'add_item':
      return { ...state, items: [...state.items, action.item] }

    case 'remove_item':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      }

    case 'reset':
      return { ...state, items: [] }

    default:
      return state
  }
}

const emptyDraft = {
  name: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
}

export default function MealForm({ defaultType = 'Lunch', onDone }) {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  const [state, dispatchLocal] = useReducer(mealReducer, {
    mealType: defaultType,
    items: [],
  })

  const [draft, setDraft] = useState(emptyDraft)
  const [error, setError] = useState('')
  const [showFoodForm, setShowFoodForm] = useState(true)

  const total = useMemo(
    () => ({
      calories: sumBy(state.items, 'calories'),
      protein: sumBy(state.items, 'protein'),
      carbs: sumBy(state.items, 'carbs'),
      fat: sumBy(state.items, 'fat'),
    }),
    [state.items]
  )

  const setField = (field) => (event) => {
    setDraft((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  function addItem() {
    if (
      !draft.name.trim() ||
      draft.calories === '' ||
      Number(draft.calories) < 0 ||
      !Number.isFinite(Number(draft.calories)) ||
      [draft.protein, draft.carbs, draft.fat].some(
        (value) => value !== '' &&
          (!Number.isFinite(Number(value)) || Number(value) < 0)
      )
    ) {
      setError('Enter a food name and valid nutritional values.')
      return
    }

    dispatchLocal({
      type: 'add_item',
      item: {
        id: crypto.randomUUID(),
        name: draft.name.trim(),
        calories: Number(draft.calories),
        protein: Number(draft.protein) || 0,
        carbs: Number(draft.carbs) || 0,
        fat: Number(draft.fat) || 0,
      },
    })

    setDraft(emptyDraft)
    setError('')
    setShowFoodForm(false)
  }

  function removeItem(id) {
    dispatchLocal({ type: 'remove_item', id })

    if (state.items.length === 1) {
      setShowFoodForm(true)
    }
  }

  function save() {
    const items = state.items.map((item) => ({
      ...item,
      type: state.mealType,
    }))

    dispatch(addMeals(items))
    dispatchLocal({ type: 'reset' })
    setDraft(emptyDraft)
    setShowFoodForm(true)

    showToast('Meal added', 'success')
    onDone?.()
  }

  

return (
  <div className="box-border max-h-[calc(80dvh-5rem)] overflow-y-auto overscroll-contain pr-2 pb-6 [scrollbar-width:thin] [scrollbar-color:#94a3b8_transparent]">

    <div className="space-y-5">

      {/* Meal Type */}
      <Select
        label="Meal type"
        options={MEAL_TYPES}
        value={state.mealType}
        onChange={(event) =>
          dispatchLocal({
            type: 'set_type',
            value: event.target.value,
          })
        }
      />

      {/* Add Food Form */}
      {showFoodForm && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Add food item
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <Input
              label="Food"
              value={draft.name}
              onChange={setField('name')}
              className="col-span-2 sm:col-span-1"
            />

            <Input
              label="Calories"
              type="number"
              min="0"
              value={draft.calories}
              onChange={setField('calories')}
            />

            <Input
              label="Protein (g)"
              type="number"
              min="0"
              value={draft.protein}
              onChange={setField('protein')}
            />

            <Input
              label="Carbs (g)"
              type="number"
              min="0"
              value={draft.carbs}
              onChange={setField('carbs')}
            />

            <Input
              label="Fat (g)"
              type="number"
              min="0"
              value={draft.fat}
              onChange={setField('fat')}
            />
          </div>

          {error && (
            <p role="alert" className="mt-2 text-xs text-bad">
              {error}
            </p>
          )}

          <Button
            type="button"
            onClick={addItem}
            className="mt-3"
          >
            Add food item
          </Button>
        </div>
      )}

      {/* Added Items */}
      {state.items.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
          <p className="border-b border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
            Added items ({state.items.length})
          </p>

          <ul className="divide-y divide-slate-100 dark:divide-white/10">
            {state.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-800 dark:text-slate-100">
                    {item.name}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.calories} kcal · P {item.protein} g · C {item.carbs} g · F {item.fat} g
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-400/10 dark:hover:text-red-400"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Add Another Food */}
      {state.items.length > 0 && !showFoodForm && (
        <button
          type="button"
          onClick={() => setShowFoodForm(true)}
          className="flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400"
        >
          <Plus size={16} />
          Add another food item
        </button>
      )}

      {/* Total */}
      {state.items.length > 0 && (
        <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/60 p-4 dark:border-emerald-400/20 dark:bg-emerald-400/5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Total
            </span>

            <span className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
              {total.calories} kcal
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl bg-white/70 py-1.5 dark:bg-white/5">
              <p className="text-slate-500 dark:text-slate-400">Protein</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                {total.protein} g
              </p>
            </div>

            <div className="rounded-xl bg-white/70 py-1.5 dark:bg-white/5">
              <p className="text-slate-500 dark:text-slate-400">Carbs</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                {total.carbs} g
              </p>
            </div>

            <div className="rounded-xl bg-white/70 py-1.5 dark:bg-white/5">
              <p className="text-slate-500 dark:text-slate-400">Fat</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                {total.fat} g
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Save Meal - Inside Scrollbar */}
      {state.items.length > 0 && (
        <Button
          type="button"
          onClick={save}
          className="w-full"
        >
          Save meal
        </Button>
      )}

    </div>
  </div>
)


}
