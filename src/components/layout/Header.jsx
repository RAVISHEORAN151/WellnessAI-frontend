import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHeartPulse,
  faCalendarWeek,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons'

import { NAV_ITEMS } from '../../utils/constants'
import { formatDate, todayISO } from '../../utils/dateUtils'
import { logout } from '../../store/authSlice'
import { LogOut } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import Button from '../ui/Button'

export default function Header() {
  const { pathname } = useLocation()

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const today = todayISO()

  const current = NAV_ITEMS.find((item) =>
    item.end
      ? pathname === item.to
      : pathname.startsWith(item.to)
  )

  function handleLogout() {
    dispatch(logout())
    navigate('/login', { replace: true })
  }

  return (
  <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-3 backdrop-blur-xl transition-shadow duration-300 sm:px-6 dark:border-white/10 dark:bg-card-dark/80">
    {/* Left: icon + title */}
    <div className="group flex min-w-0 flex-1 items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-white/5">
        <FontAwesomeIcon
          icon={current?.icon ?? faHeartPulse}
          className="text-xl text-emerald-500 dark:text-slate-200"
        />
      </div>

      <div className="min-w-0">
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="truncate bg-linear-to-br from-emerald-400 to-teal-600 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl dark:from-slate-100 dark:to-slate-300">
            {current?.label ?? 'WellnessAI'}
          </h1>

          <FontAwesomeIcon
            icon={faChevronRight}
            className="hidden shrink-0 text-[9px] text-slate-400 lg:block"
          />

          <span className="hidden shrink-0 text-xs font-medium text-slate-500 lg:block dark:text-slate-400">
            WellnessAI
          </span>
        </div>

        <p className="mt-0.5 hidden truncate text-[11px] font-medium tracking-wide text-slate-500 sm:block dark:text-slate-400">
          Your wellness journey, one day at a time.
        </p>
      </div>
    </div>

    {/* Right: date + actions */}
    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
      {/* Compact date for tablets */}
      <time
        dateTime={today}
        className="hidden h-10 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm sm:flex lg:hidden dark:border-slate-600 dark:bg-card-dark dark:text-slate-200"
      >
        <FontAwesomeIcon icon={faCalendarWeek} className="text-emerald-500" />
        {formatDate(today)}
      </time>

      {/* Full date card for desktop */}
      <time
        dateTime={today}
        className="group hidden h-11 items-center gap-3 rounded-xl border border-emerald-200 bg-white px-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md lg:flex dark:border-slate-600 dark:bg-card-dark"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-500/10">
          <FontAwesomeIcon icon={faCalendarWeek} className="text-sm text-emerald-500" />
        </div>

        <div className="flex flex-col">
          <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-emerald-600 dark:text-emerald-400">
            Today
          </span>
          <span className="whitespace-nowrap text-[13px] font-semibold tracking-wide text-slate-700 dark:text-slate-200">
            {formatDate(today)}
          </span>
        </div>

        <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
      </time>

      <div className="hidden h-8 w-px bg-slate-200 lg:block dark:bg-white/25" />

      <Button
        variant="danger"
        onClick={handleLogout}
        aria-label="Log out"
        className="h-10 px-3 text-sm"
      >
        <LogOut size={16} className="md:hidden" aria-hidden="true" />
        <span className="hidden md:inline">Log Out</span>
      </Button>

      <ThemeToggle />
    </div>
  </header>
  )
}