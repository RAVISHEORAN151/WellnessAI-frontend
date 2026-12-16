import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Card from '../ui/Card'

const tick = { fill: 'currentColor', fontSize: 12 }

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/95">
      <p className="mb-1 font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="font-semibold text-slate-900 dark:text-white">
        {payload[0].value} h sleep
      </p>
    </div>
  )
}

export default function SleepAreaChart({ data, target }) {
  const total = data.reduce((sum, day) => sum + day.sleepHours, 0)
  const average = data.length ? (total / data.length).toFixed(1) : '0.0'

  return (
    <Card>
      <div className="m-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Sleep duration</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Hours slept in this range
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
          Avg {average} h
        </span>
      </div>

      <div className="h-72 w-full min-w-0 text-slate-500 dark:text-slate-400">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart
            data={data}
            margin={{ top: 8, right: 25, left: -12, bottom: 2 }}
          >
            <defs>
              <linearGradient id="sleepAreaFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-sleep)"
                  stopOpacity={0.45}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-sleep)"
                  stopOpacity={0}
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
              domain={[0, (max) => Math.max(10, Math.ceil(max))]}
            />

            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: 'currentColor', strokeOpacity: 0.2 }}
            />

            <ReferenceLine
              y={target}
              stroke="var(--color-ok)"
              strokeDasharray="5 5"
              strokeOpacity={0.8}
              label={{
                value: `goal ${target} h`,
                position: 'insideTopRight',
                fill: 'currentColor',
                fontSize: 11,
              }}
            />

            <Area
              type="monotone"
              dataKey="sleepHours"
              stroke="var(--color-sleep)"
              strokeWidth={2.5}
              fill="url(#sleepAreaFill)"
              dot={{
                r: 3,
                fill: 'var(--color-sleep)',
                strokeWidth: 2,
                stroke: '#ffffff',
              }}
              activeDot={{ r: 6, strokeWidth: 2 }}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}