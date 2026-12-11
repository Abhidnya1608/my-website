import { ATTENDEE_CATEGORIES } from '../data/attendees.js'

export const normalizeEmail = v => v.trim().toLowerCase()

// Accepts 10-digit Indian mobiles (start 6–9), optionally written with +91, 91 or 0, spaces or dashes.
// Returns the clean 10 digits, or null when invalid.
export function normalizeMobile(v) {
  let d = v.replace(/[\s-]/g, '')
  if (!/^\+?\d+$/.test(d)) return null
  d = d.replace(/^\+/, '')
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  return /^[6-9]\d{9}$/.test(d) ? d : null
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const isEmail = v => EMAIL.test(v.trim()) && v.trim().length <= 254

export function passwordProblem(p) {
  if (p.length < 8) return 'Use at least 8 characters'
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Include at least one letter and one number'
  return null
}

export const PASSWORD_HINT = 'At least 8 characters, with a letter and a number.'

// Returns an object of field -> message (empty when everything is valid).
export function validateRegistration(v) {
  const e = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Enter your full name'
  else if (!/^[\p{L}][\p{L} .'-]*$/u.test(v.fullName.trim())) e.fullName = 'Use letters, spaces and . \' - only'
  if (!v.email.trim()) e.email = 'Enter your email address'
  else if (!isEmail(v.email)) e.email = 'Enter a valid email, like name@example.com'
  if (!v.mobile.trim()) e.mobile = 'Enter your mobile number'
  else if (!normalizeMobile(v.mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number (starting 6–9)'
  if (!v.organisation.trim()) e.organisation = 'Enter your college or organisation'
  if (!ATTENDEE_CATEGORIES.some(c => c.id === v.category)) e.category = 'Choose an attendee category'
  const pw = passwordProblem(v.password)
  if (!v.password) e.password = 'Create a password'
  else if (pw) e.password = pw
  if (!v.confirm) e.confirm = 'Re-enter your password'
  else if (v.confirm !== v.password) e.confirm = 'Passwords do not match'
  return e
}

export function validateLogin(v) {
  const e = {}
  if (!v.email.trim()) e.email = 'Enter your email address'
  else if (!isEmail(v.email)) e.email = 'Enter a valid email address'
  if (!v.password) e.password = 'Enter your password'
  return e
}
