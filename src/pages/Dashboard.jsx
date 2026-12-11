import { useEffect } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { categoryLabel } from '../data/attendees.js'
import { Notice } from '../components/AuthFields.jsx'

export default function Dashboard() {
  const { user, logout, clearNotice } = useAuth()

  useEffect(() => { if (!user) location.hash = 'login' }, [user])   // protected page
  useEffect(() => clearNotice, [])
  if (!user) return null

  const rows = [
    ['Name', user.fullName], ['Email', user.email], ['Mobile', `+91 ${user.mobile}`],
    ['College / Organisation', user.organisation], ['Attendee category', categoryLabel(user.category)],
    ['Registered on', new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })],
  ]

  return (
    <section className="dash">
      <Notice />
      <p className="kick">Attendee dashboard</p>
      <h2>Hello, {user.fullName.split(' ')[0]}</h2>
      <p className="lead">You are registered to attend TECHITHON 2027 (28–30 January, Atharva University, Mumbai).</p>

      <div className="dash-grid">
        <div className="card">
          <h3>Your details</h3>
          <dl className="profile">
            {rows.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}
          </dl>
        </div>
        <div className="card">
          <h3>What next?</h3>
          <p>Browse the programme, or sign up for a competition. Competition registration is a separate form and doesn’t need this account.</p>
          <div className="dash-links">
            <a className="btn-solid" href="#schedule">View schedule</a>
            <a className="btn-ghost" href="#competitions">Competitions</a>
            <a className="btn-ghost" href="#flagship-events">Flagship events</a>
          </div>
        </div>
      </div>

      <button className="btn-ghost logout" onClick={() => { logout(); location.hash = 'login' }}>Log out</button>
    </section>
  )
}
