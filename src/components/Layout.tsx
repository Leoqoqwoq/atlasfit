import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../lib/i18n'
import { SearchDialog } from './SearchDialog'

export function Layout() {
  const app = useApp()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [workoutsOpen, setWorkoutsOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const themeLabel = app.theme === 'light' ? 'themeLight' : app.theme === 'dark' ? 'themeDark' : 'themeSystem'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <NavLink to="/" className="side-link" onClick={() => setOpen(false)}><span>{t(app.locale, 'home')}</span></NavLink>
        <div className={`side-group ${workoutsOpen ? 'open' : ''}`}>
          <button type="button" onClick={() => setWorkoutsOpen((value) => !value)}><span>{t(app.locale, 'workouts')}</span></button>
          <div className="side-sub">
            <NavLink to="/workouts" onClick={() => setOpen(false)}>{t(app.locale, 'workouts')}</NavLink>
            <NavLink to="/my-workouts" onClick={() => setOpen(false)}>{t(app.locale, 'myWorkouts')}</NavLink>
            <NavLink to="/workout-builder" onClick={() => setOpen(false)}>{t(app.locale, 'builder')}</NavLink>
            <NavLink to="/generator" onClick={() => setOpen(false)}>{t(app.locale, 'generator')}</NavLink>
          </div>
        </div>
        <NavLink to="/routines" className="side-link" onClick={() => setOpen(false)}><span>{t(app.locale, 'routines')}</span></NavLink>
        <div className={`side-group ${toolsOpen ? 'open' : ''}`}>
          <button type="button" onClick={() => setToolsOpen((value) => !value)}><span>{t(app.locale, 'tools')}</span></button>
          <div className="side-sub">
            <NavLink to="/tools/calorie_calculator" onClick={() => setOpen(false)}>{t(app.locale, 'calorie')}</NavLink>
            <NavLink to="/tools/macro_calculator" onClick={() => setOpen(false)}>{t(app.locale, 'macro')}</NavLink>
            <NavLink to="/tools/one_rep_max_tool" onClick={() => setOpen(false)}>{t(app.locale, 'oneRm')}</NavLink>
          </div>
        </div>
        <NavLink to="/articles" className="side-link" onClick={() => setOpen(false)}><span>{t(app.locale, 'articles')}</span></NavLink>
        {app.user ? (
          <button type="button" className="side-link" onClick={app.logout}><span>{t(app.locale, 'logout')}</span></button>
        ) : (
          <>
            <NavLink to="/auth/signin" className="side-link" onClick={() => setOpen(false)}><span>{t(app.locale, 'login')}</span></NavLink>
            <NavLink to="/signup" className="side-link" onClick={() => setOpen(false)}><span>{t(app.locale, 'register')}</span></NavLink>
          </>
        )}
        <NavLink to="/workout-generator" className="build-cta" onClick={() => setOpen(false)}>{t(app.locale, 'build')}</NavLink>
      </aside>
      <div className="main">
        <header className="topbar">
          <button type="button" className="icon-btn menu-btn" aria-label="Menu" onClick={() => setOpen((value) => !value)}>☰</button>
          <NavLink to="/" className="brand"><span className="brand-mark">AF</span><span>{t(app.locale, 'brand')}</span></NavLink>
          <div className="grow" />
          <button type="button" className="pill hide-sm" onClick={() => navigate('/generator')}>{t(app.locale, 'generator')}</button>
          <button type="button" className="pill" onClick={() => app.setLocale(app.locale === 'pt' ? 'en' : 'pt')}>
            {app.locale === 'pt' ? 'PT' : 'EN'}
          </button>
          <button type="button" className="pill search-launch" onClick={() => app.setSearchOpen(true)}>{t(app.locale, 'search')}</button>
          <button type="button" className="icon-btn" aria-label={app.user ? app.user.name : t(app.locale, 'login')} onClick={() => navigate(app.user ? '/my-workouts' : '/auth/signin')}>
            {app.user ? app.user.name.slice(0, 1).toUpperCase() : '☺'}
          </button>
          <button type="button" className="icon-btn" aria-label={t(app.locale, themeLabel)} onClick={app.cycleTheme}>
            {app.theme === 'dark' ? '☾' : '☀'}
          </button>
        </header>
        <Outlet />
        <footer className="footer">
          <span>{t(app.locale, 'footerNote')}</span>
          <span>
            <NavLink to="/terms">{t(app.locale, 'terms')}</NavLink>
            {' · '}
            <NavLink to="/privacy-policy">{t(app.locale, 'privacy')}</NavLink>
            {' · '}
            <NavLink to="/disclaimer">{t(app.locale, 'disclaimer')}</NavLink>
            {' · '}
            <a href="/THIRD_PARTY_LICENSES.txt" target="_blank" rel="noreferrer">
              {app.locale === 'pt' ? 'Licenças' : 'Licenses'}
            </a>
          </span>
        </footer>
      </div>
      <SearchDialog />
      {app.notice && <div className="toast" role="status">{app.notice}</div>}
    </div>
  )
}
