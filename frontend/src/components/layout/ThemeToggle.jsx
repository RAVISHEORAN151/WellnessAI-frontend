import { useEffect} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../../context/ThemeContext'
export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="group relative h-10 w-[76px] rounded-full border border-slate-200 bg-slate-200 p-1 shadow-inner transition-colors duration-300 hover:border-emerald-300 dark:border-white/30  dark:bg-card-dark dark:hover:border-emerald-400/50"
    >
      <span className="relative flex h-full items-center justify-between px-1.5">
        <FontAwesomeIcon
          icon={faSun}
          className={`h-4 w-4 transition-all duration-300 ${
            dark
              ? 'rotate-90 scale-50 text-slate-500'
              : 'rotate-0 scale-100 text-amber-500'
          }`}
        />
        <FontAwesomeIcon
          icon={faMoon}
          className={`h-4 w-4 transition-all duration-300 ${
            dark
              ? 'rotate-0 scale-100 text-slate-200'
              : '-rotate-90 scale-50 text-slate-400'
          }`}
        />
      </span>

      <span
        className={`absolute left-1 top-1 flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          dark ? 'translate-x-9 bg-slate-900' : 'translate-x-0 bg-white'
        }`}
      >
        <FontAwesomeIcon
          icon={dark ? faMoon : faSun}
          className={`text-sm ${dark ? 'text-slate-200' : 'text-amber-500'}`}
        />
      </span>
    </button>
  )
}