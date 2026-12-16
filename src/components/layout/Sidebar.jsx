import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHeartPulse,
  faUser,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import { NAV_ITEMS } from '../../utils/constants'

// Profile picture if the user set one, otherwise the default user icon
function Avatar({ src, className, iconClassName }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`${className} object-cover`}
      />
    )
  }

  return (
    <div
      className={`${className} flex items-center justify-center bg-gradient-to-br from-sky-400 to-indigo-500`}
    >
      <FontAwesomeIcon icon={faUser} className={iconClassName} />
    </div>
  )
}

export default function Sidebar() {
  const profileName = useSelector((state) => state.settings.profileName)
  const avatar = useSelector((state) => state.settings.avatar)

  return (
    <aside className="sticky top-0 flex h-screen w-20 shrink-0 flex-col border-r border-white/10 bg-sidebar/90 text-white backdrop-blur-xl transition-all duration-300 lg:w-72">
      {/* Logo Section */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-white/5 px-4 lg:px-6">
        <div className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-emerald-500/40">
          <FontAwesomeIcon
            icon={faHeartPulse}
            className="text-lg text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
          />
        </div>

        <div className="hidden min-w-0 lg:block">
          <h1 className="text-lg font-bold leading-tight tracking-tight">
            Wellness<span className="text-emerald-400">AI</span>
          </h1>
          <p className="mt-0.5 text-[11px] font-medium tracking-wide text-white/50">
            HEALTH DASHBOARD
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Primary"
        className="mt-5 flex flex-1 flex-col gap-1.5 px-3 lg:px-4"
      >
        <div className="mb-3 flex items-center justify-between px-3">
          <p className="hidden text-[10px] font-bold uppercase tracking-[2px] text-white/40 lg:block">
            Workspace
          </p>

          <span className="hidden text-[10px] font-medium text-white/30 lg:block">
            MENU
          </span>
        </div>

        {NAV_ITEMS.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
              `group relative flex h-12 items-center gap-3 overflow-hidden rounded-xl px-3 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-white/10 text-white shadow-inner'
                  : 'text-white/60 hover:translate-x-0.5 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Active Indicator */}
                <span
                  className={`absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-emerald-400 transition-all duration-300 ${
                    isActive
                      ? 'scale-y-100 opacity-100'
                      : 'scale-y-0 opacity-0'
                  }`}
                />

                {/* Navigation Icon */}
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'text-white/60 group-hover:scale-110 group-hover:text-white'
                  }`}
                >
                  <FontAwesomeIcon
                    icon={icon}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </span>

                {/* Navigation Label */}
                <span className="hidden flex-1 lg:inline">{label}</span>

                {/* Active Arrow */}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className={`hidden text-[10px] transition-all duration-300 lg:block ${
                    isActive
                      ? 'translate-x-0 text-emerald-400 opacity-100'
                      : '-translate-x-1 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Profile Section */}
      <div className="mt-auto p-3 lg:p-4">
        {/* Wide screens: photo, name */}
        <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10 lg:block">
          <div className="flex items-center gap-3">
            <Avatar
              src={avatar}
              className="h-10 w-10 shrink-0 rounded-xl shadow-sm"
              iconClassName="text-sm text-white"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {profileName || 'Guest'}
              </p>
            </div>

            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Narrow screens: photo only */}
        <div className="flex justify-center lg:hidden">
          <Avatar
            src={avatar}
            className="h-10 w-10 rounded-xl transition-transform duration-300 hover:scale-110"
            iconClassName="text-sm text-white"
          />
        </div>
      </div>
    </aside>
  )
}