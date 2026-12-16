import { useEffect, useState } from 'react'
import PageSkeleton from '../components/ui/Skeleton'
import StatCardRow from '../components/dashboard/StatCardRow'
import WeeklyActivityChart from '../components/dashboard/WeeklyActivityChart'
import SleepTrendChart from '../components/dashboard/SleepTrendChart'
import RecentActivityList from '../components/dashboard/RecentActivityList'
import QuickActions from '../components/dashboard/QuickActions'
import GoalMini from '../components/dashboard/GoalMini'
import AssistantPreview from '../components/dashboard/AssistantPreview'   // ← added
import ErrorBoundary from '../components/ui/ErrorBoundary'

let hasLoadedOnce = false

export default function Dashboard() {
  const [loading, setLoading] = useState(!hasLoadedOnce)

  useEffect(() => {
    if (!loading) return
    const id = setTimeout(() => {
      hasLoadedOnce = true
      setLoading(false)
    }, 400)
    return () => clearTimeout(id)
  }, [loading])

  if (loading) return <PageSkeleton />

  return (
    <div className="space-y-6">
      <StatCardRow />
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="min-w-0 h-full lg:col-span-2 [&>*]:h-full">
        <ErrorBoundary compact>
          <WeeklyActivityChart />
        </ErrorBoundary>
      </div>

      <div className="min-w-0 h-full [&>*]:h-full">
        <AssistantPreview />
      </div>

      <div className="min-w-0 h-full lg:col-span-2 [&>*]:h-full">
        <ErrorBoundary compact>
          <SleepTrendChart />
        </ErrorBoundary>
      </div>

      <div className="min-w-0 h-full [&>*]:h-full">
        <GoalMini />
      </div>

      <div className="min-w-0 h-full max-h-[24rem] overflow-hidden lg:col-span-2">
        <RecentActivityList />
      </div>

      <div className="min-w-0 h-full [&>*]:h-full">
        <QuickActions />
      </div>
    </div>
    </div>
  )
}