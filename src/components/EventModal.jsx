import { forwardRef } from 'react'

// Native <dialog>: handles focus, Esc to close and the backdrop for us.
const EventModal = forwardRef(function EventModal({ event }, ref) {
  const close = () => ref.current.close()
  const onBackdropClick = e => { if (e.target === ref.current) close() }

  return (
    <dialog ref={ref} className="modal" onClick={onBackdropClick} aria-labelledby="modal-title">
      {event && (
        <div className="modal-body">
          <button className="modal-close" onClick={close} aria-label="Close">×</button>
          <img src={event.img} alt="" />
          <span className="event-tag">{event.tag}</span>
          <h3 id="modal-title">{event.title}</h3>
          <p className="modal-lead">{event.summary}</p>
          <p>{event.details}</p>
          <ul>{event.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          {event.note && <p className="modal-note">{event.note}</p>}
        </div>
      )}
    </dialog>
  )
})

export default EventModal
