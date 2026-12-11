// All TECHITHON'27 schedule data lives here.
//
// Nothing below is invented: the festival dates (28–30 January 2027) are the only confirmed
// facts. Every start time, end time, venue and the choice of which event runs on which day
// is 'TBD'. The entries are placeholders, one set per day, so each day has its own timeline.
//
// To publish a real timing, edit the entry and use 24-hour "HH:MM" (India time), e.g.
//   { id: 'd1-robo-soccer', name: 'Robo Soccer', category: 'Robotics', start: '10:00', end: '12:30', venue: 'Main Arena' }
// As soon as BOTH start and end are valid "HH:MM", the page shows a live
// Upcoming / Live / Completed badge for that item automatically. Otherwise it shows "Timing TBD".
// Entries are sorted by start time; items with TBD times keep the order written here, after timed ones.

export const TBD = 'TBD'
export const TIME_ZONE_OFFSET = '+05:30' // India Standard Time

// Filter chips. 'Other' collects every category not listed above it (Fun, FinTech, Battle Board...).
export const FILTERS = ['All', 'Flagship Events', 'Robotics', 'Gaming', 'Coding', 'Cultural', 'Other']
export const MAIN_CATEGORIES = FILTERS.filter(f => f !== 'All' && f !== 'Other')

export const DAYS = [
  { id: 'day-1', label: 'Day 1', date: '2027-01-28', title: 'Thursday, 28 January 2027' },
  { id: 'day-2', label: 'Day 2', date: '2027-01-29', title: 'Friday, 29 January 2027' },
  { id: 'day-3', label: 'Day 3', date: '2027-01-30', title: 'Saturday, 30 January 2027' },
]

// Placeholder item. `category` may be any label; anything outside MAIN_CATEGORIES filters under "Other".
const slot = (day, key, name, category) => ({
  id: `${day}-${key}`, day, name: `${name} (${TBD})`, category,
  start: TBD, end: TBD, venue: TBD,
})

const placeholders = day => [
  slot(day, 'flagship', 'Flagship event session', 'Flagship Events'),
  slot(day, 'robotics', 'Robotics competitions', 'Robotics'),
  slot(day, 'gaming', 'Gaming competitions', 'Gaming'),
  slot(day, 'coding', 'Coding competitions', 'Coding'),
  slot(day, 'cultural', 'Cultural performances', 'Cultural'),
  slot(day, 'other', 'Fun, FinTech and Battle Board events', 'Fun / FinTech / Battle Board'),
]

// Edit each day's list separately.
export const SCHEDULE = {
  'day-1': placeholders('day-1'),
  'day-2': placeholders('day-2'),
  'day-3': placeholders('day-3'),
}

// ── helpers used by the page ─────────────────────────────────────────────────────────
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/
export const hasTiming = e => HHMM.test(e.start) && HHMM.test(e.end)

export const filterOf = e => (MAIN_CATEGORIES.includes(e.category) ? e.category : 'Other')

// 'upcoming' | 'live' | 'completed' | null (null = timing not available)
export function statusOf(e, date, now = Date.now()) {
  if (!hasTiming(e)) return null
  const t = hhmm => new Date(`${date}T${hhmm}:00${TIME_ZONE_OFFSET}`).getTime()
  if (now < t(e.start)) return 'upcoming'
  return now < t(e.end) ? 'live' : 'completed'
}

export function sortedFor(dayId) {
  const items = SCHEDULE[dayId] || []
  const timed = items.filter(hasTiming).sort((a, b) => a.start.localeCompare(b.start))
  return [...timed, ...items.filter(e => !hasTiming(e))]
}

// "13:30" -> "1:30 PM"; TBD stays TBD.
export function formatTime(t) {
  if (!HHMM.test(t)) return TBD
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}
