import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import useMediaQuery from '../../hooks/useMediaQuery'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import Header from './Header'
import PageSkeleton from '../ui/Skeleton'
import ErrorBoundary from '../ui/ErrorBoundary'

export default function AppLayout() {
  const location = useLocation()
  const isDesktop = useMediaQuery('(min-width: 1035px)')   

  return (
    <div className="flex min-h-dvh bg-page text-slate-900 dark:bg-page-dark dark:text-[#E6F2F0]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-brand focus:shadow-lg"
      >
        Skip to content
      </a>

      {isDesktop ? (
        // full window height, and it stays in place while the page scrolls
        <div className="sticky top-0 h-dvh shrink-0 self-start">
          <Sidebar />
        </div>
      ) : (
        <MobileNav />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        {/* room for the bottom nav only while the bottom nav is on screen */}
        <main
          id="main"
          tabIndex={-1}
          className={`flex-1 p-6 outline-none ${isDesktop ? '' : 'pb-24'}`}
        >
          <ErrorBoundary key={location.pathname}>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  )
}