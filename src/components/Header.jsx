import { useEffect, useRef } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

const DARK_BG = '#07142a'

export default function Header() {
  const header = useRef()
  const { user, logout } = useAuth()

  // Scroll progress bar along the bottom edge of the header.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      header.current.style.setProperty('--p', max > 0 ? scrollY / max : 0)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    const isDark = getComputedStyle(root).getPropertyValue('--bg').trim() === DARK_BG
    root.dataset.theme = isDark ? 'light' : 'dark'
  }

  return (
    <header ref={header}>
      <a className="logo" href="#top">TECHITHON <b>2027</b></a>
      <nav>
        <a href="#atharva">Atharva University</a>
        <a href="#techithon">About the event</a>
        <a href="#flagship-events">Flagship Events</a>
        <a href="#competitions">Competitions</a>
        <a href="#schedule">Schedule</a>
      </nav>
      <div className="auth-links">
        {user ? (
          <>
            <a href="#dashboard" className="hi">Hi, {user.fullName.split(' ')[0]}</a>
            <button className="chip" onClick={() => { logout(); location.hash = 'login' }}>Log out</button>
          </>
        ) : (
          <>
            <a href="#login">Log in</a>
            <a href="#register" className="reg-link">Register</a>
          </>
        )}
      </div>
      <button className="chip" onClick={toggleTheme} aria-label="Toggle light or dark theme">◐</button>
    </header>
  )
}
