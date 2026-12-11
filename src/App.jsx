// Views chosen by the URL hash: #flagship-events (events page), #schedule, #competitions and
// #competitions-<category> (competitions), anything else is the home page (and scrolls
// to #atharva, #techithon, etc.).
import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './Home.jsx'
import FlagshipEvents from './pages/FlagshipEvents.jsx'
import Competitions from './pages/Competitions.jsx'
import Schedule from './pages/Schedule.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { AuthProvider } from './auth/AuthContext.jsx'

const EVENTS_PAGE = 'flagship-events'
// Simple pages keyed by hash. Anything else is the home page (or a competitions route).
const PAGES = { schedule: Schedule, register: Register, login: Login, dashboard: Dashboard }
const currentHash = () => location.hash.slice(1)
const isCompetitions = h => h === 'competitions' || h.startsWith('competitions-')

export default function App() {
  const [hash, setHash] = useState(currentHash)

  useEffect(() => {
    const onChange = () => setHash(currentHash())
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])

  // After the view changes, jump to the requested section (or the top).
  useEffect(() => {
    const target = hash && hash !== EVENTS_PAGE && !isCompetitions(hash) && !PAGES[hash] && document.getElementById(hash)
    target ? target.scrollIntoView() : scrollTo(0, 0)
  }, [hash])

  const Page = PAGES[hash]

  return (
    <AuthProvider>
      <Header />
      <main>
        {hash === EVENTS_PAGE ? <FlagshipEvents />
          : isCompetitions(hash) ? <Competitions categoryId={hash.slice('competitions-'.length)} />
          : Page ? <Page />
          : <Home />}
      </main>
      <Footer />
    </AuthProvider>
  )
}
