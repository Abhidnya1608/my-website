import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { validateLogin } from '../auth/validators.js'
import { AuthCard, Notice, PasswordField, TextField } from '../components/AuthFields.jsx'

export default function Login() {
  const { user, login, clearNotice } = useAuth()
  const [v, setV] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const set = k => val => { setV(x => ({ ...x, [k]: val })); if (errors[k]) setErrors(e => ({ ...e, [k]: undefined })) }

  useEffect(() => { if (user) location.hash = 'dashboard' }, [user])
  useEffect(() => clearNotice, [])            // clear any message when leaving the page

  async function submit(ev) {
    ev.preventDefault()
    const found = validateLogin(v)
    setErrors(found)
    if (Object.keys(found).length) return
    setBusy(true)
    const res = await login(v)
    setBusy(false)
    if (res.ok) location.hash = 'dashboard'
    else setErrors(res.errors)
  }

  return (
    <AuthCard title="Log in" lead="Log in to your TECHITHON 2027 attendee account.">
      <Notice />
      <form onSubmit={submit} noValidate>
        {errors.form && <p className="notice error" role="alert">{errors.form}</p>}
        <div className="afields one">
          <TextField label="Email address" type="email" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
          <PasswordField label="Password" value={v.password} onChange={set('password')} error={errors.password} autoComplete="current-password" />
        </div>
        <button className="btn-solid auth-submit" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        <p className="auth-switch">New here? <a href="#register">Create an account</a></p>
      </form>
    </AuthCard>
  )
}
