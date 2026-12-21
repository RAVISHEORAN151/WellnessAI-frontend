import { useSelector } from 'react-redux'
import { Footprints, Moon, Droplets, Flame, Dumbbell } from 'lucide-react'
import { METRICS } from '../../utils/constants'
import { selectTodayStats, selectTargets } from '../../store/selectors'
import StatCard from './StatCard'

const ICONS = {
  steps: Footprints,
  sleepHours: Moon,
  waterGlasses: Droplets,
  calories: Flame,
  exerciseMin: Dumbbell,
}

export default function StatCardRow() {
  const stats = useSelector(selectTodayStats)
  const targets = useSelector(selectTargets)

  return (
    <div className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 pt-1 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0">
      {METRICS.map((m) => (
        <div key={m.key} className="min-w-[11rem] shrink-0 snap-start lg:min-w-0">
          <StatCard
            label={m.label}
            value={stats[m.key]}
            target={targets[m.key]}
            unit={m.unit}
            color={m.color}
            icon={ICONS[m.key]}
          />
        </div>
      ))}
    </div>
  )
}