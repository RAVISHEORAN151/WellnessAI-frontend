import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHeartPulse,
  faBed,
  faBullseye,
  faRobot,
  faSliders,
  faPlateWheat,
  faPersonBiking,
} from '@fortawesome/free-solid-svg-icons'

const TABS = [
  { to: '/',          label: 'Home',  icon: faHeartPulse,    end: true },
  { to: '/activity',  label: 'Move',  icon:  faPersonBiking },
  { to: '/sleep',     label: 'Sleep',    icon: faBed },
  { to: '/nutrition', label: 'Food',  icon: faPlateWheat},
  { to: '/goals',     label: 'Goals', icon: faBullseye },
  { to: '/assistant', label: 'AI',    icon: faRobot },
  { to: '/settings',  label: 'Settings',     icon: faSliders },
]

export default function MobileNav() {
  return (
    <nav
  aria-label="Primary"
  className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white dark:border-white/10 dark:bg-card-dark"
>
      {TABS.map(({ to, label, icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `group relative flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors min-[360px]:text-[11px]  ${
              isActive
                ? 'text-brand dark:text-accent'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`absolute top-0 h-0.5 w-8 rounded-full bg-brand transition-all duration-300 dark:bg-accent ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <span
                className={`flex h-8 w-9 items-center justify-center rounded-full min-[360px]:w-12 transition-all duration-200 ${
                  isActive
                    ? 'bg-brand/10 dark:bg-accent/10'
                    : 'bg-transparent group-hover:bg-slate-100 dark:group-hover:bg-white/5'
                }`}
              >
                <FontAwesomeIcon
                  icon={icon}
                  aria-hidden="true"
                  className="text-base"
                />
              </span>

             <span className="max-w-full truncate">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}