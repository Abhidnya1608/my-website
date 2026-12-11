import { useRef, useState } from 'react'
import { FLAGSHIP_EVENTS } from '../data/flagshipEvents.js'
import EventModal from '../components/EventModal.jsx'

export default function FlagshipEvents() {
  const [active, setActive] = useState(null)
  const dialog = useRef()

  const open = event => { setActive(event); dialog.current.showModal() }

  return (
    <section className="flagship">
      <a className="back" href="#top">Back to home</a>
      <h2>Flagship Events</h2>
      <p className="lead">Seven headline experiences at TECHITHON 2027. Select an event to see the details.</p>

      <div className="event-grid">
        {FLAGSHIP_EVENTS.map(event => (
          <button key={event.id} className="card event-card" onClick={() => open(event)}>
            <img src={event.img} alt="" loading="lazy" />
            <span className="event-tag">{event.tag}</span>
            <h3>{event.title}</h3>
            <p>{event.summary}</p>
          </button>
        ))}
      </div>

      <EventModal ref={dialog} event={active} />
    </section>
  )
}
