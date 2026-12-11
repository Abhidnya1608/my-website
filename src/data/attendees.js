// Attendee categories for general TECHITHON'27 website registration.
// (This is NOT competition registration; that lives in competitions.js.)
export const ATTENDEE_CATEGORIES = [
  { id: 'visitor', label: 'Visitor', hint: 'Attending to explore the event' },
  { id: 'participant', label: 'Participant', hint: 'Taking part in the event' },
  { id: 'incubator', label: 'Incubator', hint: 'Incubation centre or startup mentor' },
  { id: 'hr-industry', label: 'HR / Industry', hint: 'Company, hiring or industry representative' },
]
export const categoryLabel = id => ATTENDEE_CATEGORIES.find(c => c.id === id)?.label ?? id
