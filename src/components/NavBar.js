import { NavLink } from 'react-router-dom'
import { useTheme } from '../ThemeProvider'
import logo from '../assets/logo.svg'

export default function NavBar() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <header className="header">
      <nav className="nav container" aria-label="Primary">
        <div className="brand">
          <img src={logo} alt="Evergreen Health logo" className="logo" />
          <span className="brand-name">Evergreen Health</span>
        </div>

        <input id="nav-toggle" type="checkbox" className="nav-toggle" aria-label="Toggle menu" />
        <label htmlFor="nav-toggle" className="hamburger" aria-hidden="true">☰</label>

        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/resources">Resources</NavLink></li>
          <li><NavLink to="/careers">Careers</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li>
            <button
              className="btn theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2m0 16v2M4 12H2m20 0h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span className="sr-only">{isDark ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
