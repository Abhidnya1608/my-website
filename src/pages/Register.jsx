import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { PASSWORD_HINT, validateRegistration } from '../auth/validators.js'
import { ATTENDEE_CATEGORIES } from '../data/attendees.js'
import { AuthCard, AuthField, PasswordField, TextField } from '../components/AuthFields.jsx'

const EMPTY = { fullName: '', email: '', mobile: '', organisation: '', category: '', password: '', confirm: '' }

export default function Register() {
  const { user, register } = useAuth()
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const set = k => val => { setV(x => ({ ...x, [k]: val })); if (errors[k]) setErrors(e => ({ ...e, [k]: undefined })) }

  useEffect(() => { if (user) location.hash = 'dashboard' }, [user])

  async function submit(ev) {
    ev.preventDefault()
    const found = validateRegistration(v)
    setErrors(found)
    if (Object.keys(found).length) {
      document.querySelector('.auth [role="alert"]')?.closest('.afield')?.querySelector('input')?.focus()
      return
    }
    setBusy(true)
    const res = await register(v)
    setBusy(false)
    if (res.ok) location.hash = 'dashboard'
    else setErrors(res.errors)
  }

  return (
    <AuthCard title="Register" lead="Create your attendee account for TECHITHON 2027. This is separate from competition registration.">
      <form onSubmit={submit} noValidate>
        {errors.form && <p className="notice error" role="alert">{errors.form}</p>}
        <div className="afields">
          <TextField label="Full name" value={v.fullName} onChange={set('fullName')} error={errors.fullName} autoComplete="name" />
          <TextField label="Email address" type="email" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
          <TextField label="Mobile number" type="tel" inputMode="tel" value={v.mobile} onChange={set('mobile')} error={errors.mobile}
            hint="10-digit Indian mobile, e.g. 98765 43210" autoComplete="tel" />
          <TextField label="College / Organisation" value={v.organisation} onChange={set('organisation')} error={errors.organisation} autoComplete="organization" />
        </div>

        <fieldset className="cats" aria-describedby={errors.category ? 'cat-err' : undefined}>
          <legend>Attendee category</legend>
          <div className="cat-options">
            {ATTENDEE_CATEGORIES.map(c => (
              <label key={c.id} className={`cat-opt${v.category === c.id ? ' on' : ''}`}>
                <input type="radio" name="category" value={c.id} checked={v.category === c.id} onChange={() => set('category')(c.id)} />
                <b>{c.label}</b><small>{c.hint}</small>
              </label>
            ))}
          </div>
          {errors.category && <em id="cat-err" className="field-err" role="alert">{errors.category}</em>}
        </fieldset>

        <div className="afields">
          <PasswordField label="Password" value={v.password} onChange={set('password')} error={errors.password} hint={PASSWORD_HINT} autoComplete="new-password" />
          <PasswordField label="Confirm password" value={v.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />
        </div>

        <button className="btn-solid auth-submit" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
        <p className="auth-switch">Already registered? <a href="#login">Log in</a></p>
      </form>
    </AuthCard>
  )
}
