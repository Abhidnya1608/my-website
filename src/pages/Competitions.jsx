import { useRef, useState } from 'react'
import {
  CATEGORIES, COMPETITIONS, competitionsIn, getCategory, teamSizeLabel,
} from '../data/competitions.js'
import CompetitionModal from '../components/CompetitionModal.jsx'
import RegistrationModal from '../components/RegistrationModal.jsx'

// `categoryId` comes from the URL hash: #competitions (all categories) or #competitions-<id>.
export default function Competitions({ categoryId }) {
  const category = getCategory(categoryId)
  const [active, setActive] = useState(null)
  const [session, setSession] = useState(0)
  const details = useRef()
  const register = useRef()

  const openDetails = c => { setActive(c); details.current.showModal() }
  const openRegister = c => {
    setActive(c); setSession(s => s + 1)
    if (details.current.open) details.current.close()
    register.current.showModal()
  }

  return (
    <section className="comps">
      {category ? (
        <>
          <a className="back" href="#competitions">All categories</a>
          <h2 style={{ '--c': category.color }}>{category.icon} {category.name}</h2>
          <p className="lead">{category.blurb} Select a competition to see its details or register.</p>

          <div className="event-grid">
            {competitionsIn(category.id).map(c => (
              <article key={c.id} className="card comp-card" style={{ '--c': category.color }}>
                <div className="comp-icon" aria-hidden="true">{c.icon}</div>
                <span className="event-tag">{category.name}</span>
                <h3>{c.name}</h3>
                <p>{teamSizeLabel(c.registration)}</p>
                <div className="card-actions">
                  <button className="btn-ghost" onClick={() => openDetails(c)}>View Details</button>
                  <button className="btn-solid" disabled={c.status === 'Closed'} onClick={() => openRegister(c)}>Register</button>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <>
          <a className="back" href="#top">Back to home</a>
          <h2>Competitions</h2>
          <p className="lead">{COMPETITIONS.length} competitions across {CATEGORIES.length} categories. Pick a category to explore. No website sign-up is needed to browse or register.</p>

          <div className="cat-grid">
            {CATEGORIES.map(cat => (
              <a key={cat.id} className="card cat-card" href={`#competitions-${cat.id}`} style={{ '--c': cat.color }}>
                <div className="comp-icon" aria-hidden="true">{cat.icon}</div>
                <h3>{cat.name}</h3>
                <p>{cat.blurb}</p>
                <span className="cat-count">{competitionsIn(cat.id).length} competitions →</span>
              </a>
            ))}
          </div>
        </>
      )}

      <CompetitionModal ref={details} competition={active} onRegister={openRegister} />
      <RegistrationModal ref={register} competition={active} session={session} />
    </section>
  )
}
