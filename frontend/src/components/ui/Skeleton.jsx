const block = 'rounded-2xl bg-slate-200 dark:bg-white/10'

export default function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-busy="true" aria-label="Loading">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`h-32 ${block}`} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className={`h-80 ${block}`} />
          <div className={`h-80 ${block}`} />
        </div>
        <div className={`h-48 ${block}`} />
      </div>
    </div>
  )
}