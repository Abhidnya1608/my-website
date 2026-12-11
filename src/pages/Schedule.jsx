import { useEffect, useState } from 'react'
import { DAYS, FILTERS, filterOf, formatTime, sortedFor, statusOf } from '../data/schedule.js'

const STATUS_LABEL = { upcoming: 'Upcoming', live: 'Live', completed: 'Completed' }

export default function Schedule() {
  const [dayId, setDayId] = useState(DAYS[0].id)
  const [filter, setFilter] = useState('All')
  const [now, setNow] = useState(Date.now())

  // Re-check statuses every 30 seconds so "Live" and "Completed" stay current.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])

  const day = DAYS.find(d => d.id === dayId)
  const items = sortedFor(dayId).filter(e => filter === 'All' || filterOf(e) === filter)

  return (
    <section className="sched">
      <a className="back" href="#top">Back to home</a>
      <h2>Schedule</h2>
      <p className="lead">Three days of TECHITHON 2027. Timings and venues are being finalised and show as TBD until announced.</p>

      <div className="tabs" role="tablist" aria-label="Festival day">
        {DAYS.map(d => (
          <button key={d.id} role="tab" id={`tab-${d.id}`} aria-selected={d.id === dayId} aria-controls="sched-panel"
            className={d.id === dayId ? 'on' : ''} onClick={() => setDayId(d.id)}>
            <b>{d.label}</b><small>{d.date.slice(8)} Jan</small>
          </button>
        ))}
      </div>

      <div className="filters" role="group" aria-label="Filter by category">
        {FILTERS.map(f => (
          <button key={f} className={`fchip${f === filter ? ' on' : ''}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div id="sched-panel" role="tabpanel" aria-labelledby={`tab-${dayId}`}>
        <h3 className="day-title">{day.title}</h3>
        {items.length === 0 ? (
          <p className="empty">No {filter} items scheduled for {day.label} yet.</p>
        ) : (
          <ol className="timeline">
            {items.map(e => {
              const status = statusOf(e, day.date, now)
              return (
                <li key={e.id} className={`t-item ${status || 'tbd'}`}>
                  <span className="t-dot" aria-hidden="true" />
                  <div className="card t-card">
                    <div className="t-head">
                      <h4>{e.name}</h4>
                      <span className={`badge ${status || 'tbd'}`}>{status ? STATUS_LABEL[status] : 'Timing TBD'}</span>
                    </div>
                    <dl className="t-meta">
                      <div><dt>Start</dt><dd>{formatTime(e.start)}</dd></div>
                      <div><dt>End</dt><dd>{formatTime(e.end)}</dd></div>
                      <div><dt>Venue</dt><dd>{e.venue}</dd></div>
                      <div><dt>Category</dt><dd>{e.category}</dd></div>
                    </dl>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
