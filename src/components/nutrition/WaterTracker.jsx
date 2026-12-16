import { useId } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Droplets, Minus, Plus } from 'lucide-react'
import Card from '../ui/Card'
import { addWater, removeWater, setWater } from '../../store/logsSlice'
import { selectTodayLog } from '../../store/selectors'
import { todayISO } from '../../utils/dateUtils'

const CUPS = 8
const TOP = 10
const BOTTOM = 152
const HEIGHT = BOTTOM - TOP
const GLASS_PATH = 'M20 10 H100 L92 146 Q91 152 85 152 H35 Q29 152 28 146 Z'
const WAVE =
  'M0 10 Q15 4 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10 V170 H0 Z'

function WaterGlass({ count, onSelect }) {
  const clipId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const level = Math.min(count, CUPS) / CUPS
  const offset = (1 - level) * HEIGHT

  return (
    <div
      className="relative"
      style={{ width: 144, height: 192 }}
      role="group"
      aria-label="Water glasses"
    >
      <svg viewBox="0 0 120 160" width="100%" height="100%" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={GLASS_PATH} />
          </clipPath>
        </defs>

        <path d={GLASS_PATH} className="fill-slate-100 dark:fill-white/5" />

        <g clipPath={`url(#${clipId})`}>
          {count > 0 && (
            <g
              className="transition-transform duration-500 motion-reduce:transition-none"
              style={{ transform: `translateY(${offset}px)` }}
            >
              <path d={WAVE} className="water-wave-back fill-water opacity-40" />
              <path d={WAVE} className="water-wave fill-water opacity-80" />
            </g>
          )}

          {Array.from({ length: CUPS - 1 }, (_, index) => {
            const y = BOTTOM - ((index + 1) / CUPS) * HEIGHT
            return (
              <line
                key={index}
                x1="0"
                x2="120"
                y1={y}
                y2={y}
                strokeDasharray="3 4"
                className="stroke-slate-400/50 dark:stroke-white/20"
              />
            )
          })}
        </g>

        <path
          d={GLASS_PATH}
          fill="none"
          strokeWidth="3"
          strokeLinejoin="round"
          className="stroke-slate-300 dark:stroke-white/30"
        />
      </svg>

      <div
        className="absolute inset-x-0 flex flex-col-reverse"
        style={{
          top: `${(TOP / 160) * 100}%`,
          bottom: `${((160 - BOTTOM) / 160) * 100}%`,
        }}
      >
        {Array.from({ length: CUPS }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index + 1)}
            aria-label={`Set water to ${index + 1} glasses`}
            aria-pressed={index < count}
            title={`${index + 1} glasses`}
            className="flex-1 rounded-sm transition-colors hover:bg-slate-900/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent dark:hover:bg-white/10"
          />
        ))}
      </div>
    </div>
  )
}

export default function WaterTracker() {
  const dispatch = useDispatch()
  const count = useSelector(selectTodayLog).waterGlasses
  const today = todayISO()
  const progress = Math.min((count / CUPS) * 100, 100)

  function selectGlass(glasses) {
    const next = glasses === count ? glasses - 1 : glasses
    dispatch(setWater({ date: today, glasses: next }))
  }

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-water/10 text-water">
            <Droplets size={17} aria-hidden="true" />
          </span>

          <div>
            <h3 className="text-base font-semibold">Water</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Stay hydrated through the day
            </p>
          </div>
        </div>

       
      </div>

      <div className="flex flex-1 flex-col items-center justify-evenly gap-5 px-4 py-5">
        <WaterGlass count={count} onSelect={selectGlass} />

        <div className="w-full max-w-xs rounded-2xl border border-slate-200 bg-slate-50/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => dispatch(removeWater(today))}
              disabled={count <= 0}
              aria-label="Remove one glass"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-red-400/40 dark:hover:text-red-400"
            >
              <Minus size={16} aria-hidden="true" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Daily goal</span>
                <span>{Math.round(progress)}%</span>
              </div>

              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-water transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => dispatch(addWater(today))}
              disabled={count >= 20}
              aria-label="Add one glass"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-water hover:text-water disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-water/50 dark:hover:text-water"
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}