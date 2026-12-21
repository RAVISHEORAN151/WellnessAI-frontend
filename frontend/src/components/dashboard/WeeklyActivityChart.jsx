import { useSelector } from 'react-redux'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Card from '../ui/Card'
import { selectLast7Days, selectTargets } from '../../store/selectors'

const tick = { fill: 'currentColor', fontSize: 12 }

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/95">
      <p className="mb-1 font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="font-semibold text-slate-900 dark:text-white">
        {payload[0].value.toLocaleString('en-IN')} steps
      </p>
    </div>
  )
}

export default function WeeklyActivityChart() {
  const data = useSelector(selectLast7Days)
  const target = useSelector(selectTargets).steps
  console.table(data)

  const total = data.reduce((sum, day) => sum + day.steps, 0)
  const average = data.length ? Math.round(total / data.length) : 0

  return (
    <Card>
      <div className="m-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Weekly activity</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Steps over the last 7 days
          </p>
        </div>

        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
          Avg {average.toLocaleString('en-IN')}
        </div>
      </div>

      <div className="h-72 text-slate-500 dark:text-slate-400">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
          >
            <defs>
              <linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-steps)"
                  stopOpacity={1}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-steps)"
                  stopOpacity={0.35}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="label"
              tick={tick}
              axisLine={false}
              tickLine={false}
              dy={6}
            />

            <YAxis
              tick={tick}
              axisLine={false}
              tickLine={false}
              domain={[0, (max) => Math.max(max, target)]}
            />

            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: 'currentColor', fillOpacity: 0.05 }}
            />

            <ReferenceLine
              y={target}
              stroke="var(--color-ok)"
              strokeDasharray="5 5"
              strokeOpacity={0.8}
              label={{
                value: 'Goal',
                position: 'insideTopRight',
                fill: 'currentColor',
                fontSize: 11,
              }}
            />

            <Bar
              dataKey="steps"
              fill="url(#stepsGradient)"
              radius={[8, 8, 0, 0]}
              maxBarSize={44}
              animationDuration={700}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}