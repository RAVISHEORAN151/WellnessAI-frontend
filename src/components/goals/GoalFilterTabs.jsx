import Select from '../ui/Select'
import Tabs from '../ui/Tabs'
import { GOAL_FILTERS } from '../../utils/constants'

export default function GoalFilterTabs({ value, onChange, counts = {} }) {
  const options = GOAL_FILTERS.map((filter) => ({
    value: filter.value,
    label: `${filter.label} (${counts[filter.value] ?? 0})`,
  }))

  return (
    <>
      {/* phones (below 768 px): dropdown */}
      <Select
        label="Filter goals"
        hideLabel
        options={options}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full md:hidden"
      />

      {/* laptop and desktop (768 px and up): tabs */}
      <div className="hidden md:block">
        <Tabs label="Filter goals" tabs={options} value={value} onChange={onChange} />
      </div>
    </>
  )
}