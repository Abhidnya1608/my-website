import { forwardRef } from 'react'
import { getCategory, teamSizeLabel } from '../data/competitions.js'

const Row = ({ label, children }) => (
  <div className="detail-row"><dt>{label}</dt><dd>{children}</dd></div>
)

// Details modal. Native <dialog> handles focus, Esc and the backdrop.
const CompetitionModal = forwardRef(function CompetitionModal({ competition, onRegister }, ref) {
  const close = () => ref.current.close()
  const c = competition
  const category = c && getCategory(c.categoryId)
  const rules = c && (Array.isArray(c.rules) ? c.rules : [c.rules])

  return (
    <dialog ref={ref} className="modal" aria-labelledby="comp-title"
      onClick={e => { if (e.target === ref.current) close() }}>
      {c && (
        <div className="modal-body comp-modal" style={{ '--c': category.color }}>
          <button className="modal-close" onClick={close} aria-label="Close">×</button>
          <div className="comp-hero"><span aria-hidden="true">{c.icon}</span></div>
          <span className="event-tag">{category.name}</span>
          <h3 id="comp-title">{c.name}</h3>

          <dl className="details">
            <Row label="Description">{c.description}</Row>
            <Row label="Rules">
              {rules.length === 1 ? rules[0] : <ul>{rules.map(r => <li key={r}>{r}</li>)}</ul>}
            </Row>
            <Row label="Team size">{teamSizeLabel(c.registration)}</Row>
            <Row label="Eligibility">{c.eligibility}</Row>
            <Row label="Date and time">{c.dateTime}</Row>
            <Row label="Venue">{c.venue}</Row>
            <Row label="Registration status"><span className="status">{c.status}</span></Row>
          </dl>

          <div className="modal-actions">
            <button className="btn-solid" disabled={c.status === 'Closed'} onClick={() => onRegister(c)}>
              {c.status === 'Closed' ? 'Registration closed' : 'Register'}
            </button>
            <button className="btn-ghost" onClick={close}>Close</button>
          </div>
        </div>
      )}
    </dialog>
  )
})

export default CompetitionModal
