// FRONTEND-ONLY PROTOTYPE AUTH.
// Accounts and the login session live in this browser's localStorage. There is no server, so this
// is NOT secure authentication and must not be used for real accounts. Passwords are stored as a
// salted SHA-256 hash (never plain text), which only keeps them from being read casually.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { normalizeEmail, normalizeMobile } from './validators.js'

const USERS_KEY = 'techithon27.users'
const SESSION_KEY = 'techithon27.session'

const readUsers = () => {
  try { const u = JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); return Array.isArray(u) ? u : [] } catch { return [] }
}
const writeUsers = users => localStorage.setItem(USERS_KEY, JSON.stringify(users))
const readSession = () => { try { return localStorage.getItem(SESSION_KEY) } catch { return null } }

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) throw new Error('crypto-unavailable')
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('')
}
const newSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('')

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

const STORAGE_ERROR = 'Your browser blocked local storage, so the account could not be saved. Allow site data and try again.'

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(readUsers)
  const [sessionEmail, setSessionEmail] = useState(readSession)   // restores login after a refresh
  const [notice, setNotice] = useState(null)                      // { type: 'success' | 'error' | 'info', text }

  // Keep several open tabs in sync (login/logout/register in one tab shows in the others).
  useEffect(() => {
    const onStorage = e => {
      if (e.key === USERS_KEY) setUsers(readUsers())
      if (e.key === SESSION_KEY) setSessionEmail(readSession())
    }
    addEventListener('storage', onStorage)
    return () => removeEventListener('storage', onStorage)
  }, [])

  const user = useMemo(() => {
    const u = users.find(x => x.email === sessionEmail)
    if (!u) return null
    const { passwordHash, salt, ...safe } = u            // never hand the hash to the UI
    return safe
  }, [users, sessionEmail])

  const startSession = email => {
    try { localStorage.setItem(SESSION_KEY, email) } catch { /* in-memory session still works */ }
    setSessionEmail(email)
  }

  // Returns { ok: true } or { ok: false, errors: { field?: msg, form?: msg } }
  const register = useCallback(async v => {
    const email = normalizeEmail(v.email)
    const current = readUsers()                           // re-read: another tab may have registered
    if (current.some(u => u.email === email)) {
      return { ok: false, errors: { email: 'This email is already registered. Please log in instead.' } }
    }
    try {
      const salt = newSalt()
      const record = {
        id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        fullName: v.fullName.trim().replace(/\s+/g, ' '),
        email,
        mobile: normalizeMobile(v.mobile),
        organisation: v.organisation.trim(),
        category: v.category,
        salt, passwordHash: await hashPassword(v.password, salt),
        createdAt: new Date().toISOString(),
      }
      const next = [...current, record]
      writeUsers(next)
      setUsers(next)
      startSession(email)
      setNotice({ type: 'success', text: `Registration successful. Welcome to TECHITHON’27, ${record.fullName.split(' ')[0]}!` })
      return { ok: true }
    } catch (err) {
      const text = err.message === 'crypto-unavailable'
        ? 'This browser cannot create the password hash here (it needs a secure https or localhost page).'
        : STORAGE_ERROR
      return { ok: false, errors: { form: text } }
    }
  }, [])

  const login = useCallback(async ({ email, password }) => {
    const e = normalizeEmail(email)
    const found = readUsers().find(u => u.email === e)
    if (!found) return { ok: false, errors: { email: 'No account found with this email. Please register first.' } }
    try {
      if (await hashPassword(password, found.salt) !== found.passwordHash) {
        return { ok: false, errors: { password: 'Incorrect password. Please try again.' } }
      }
    } catch {
      return { ok: false, errors: { form: 'This browser cannot verify passwords here (it needs a secure https or localhost page).' } }
    }
    setUsers(readUsers())
    startSession(found.email)
    setNotice({ type: 'success', text: `Welcome back, ${found.fullName.split(' ')[0]}! You are logged in.` })
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    try { localStorage.removeItem(SESSION_KEY) } catch { /* ignore */ }
    setSessionEmail(null)
    setNotice({ type: 'info', text: 'You have been logged out.' })
  }, [])

  const value = useMemo(() => ({
    user, notice, register, login, logout, clearNotice: () => setNotice(null),
  }), [user, notice, register, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
