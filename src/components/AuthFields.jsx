import { useId, useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

// Reusable building blocks for the login and registration forms.

export function AuthField({ label, error, hint, children }) {
  const id = useId()
  return (
    <div className="afield">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-e` : hint ? `${id}-h` : undefined })}
      {hint && !error && <small id={`${id}-h`}>{hint}</small>}
      {error && <em id={`${id}-e`} className="field-err" role="alert">{error}</em>}
    </div>
  )
}

export function TextField({ label, error, hint, value, onChange, ...rest }) {
  return (
    <AuthField label={label} error={error} hint={hint}>
      {a => <input {...a} {...rest} value={value} onChange={e => onChange(e.target.value)} />}
    </AuthField>
  )
}

export function PasswordField({ label, error, hint, value, onChange, ...rest }) {
  const [show, setShow] = useState(false)
  return (
    <AuthField label={label} error={error} hint={hint}>
      {a => (
        <div className="pw">
          <input {...a} {...rest} type={show ? 'text' : 'password'} value={value} onChange={e => onChange(e.target.value)} />
          <button type="button" onClick={() => setShow(s => !s)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show}>
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
      )}
    </AuthField>
  )
}

export function AuthCard({ title, lead, children }) {
  return (
    <section className="auth">
      <div className="auth-card card">
        <h2>{title}</h2>
        <p className="lead">{lead}</p>
        {children}
        <p className="proto-note">Prototype only: accounts are stored in this browser’s local storage, not on a server. It is not secure authentication, so don’t use a password you use elsewhere.</p>
      </div>
    </section>
  )
}

export function Notice() {
  const { notice, clearNotice } = useAuth()
  if (!notice) return null
  return (
    <div className={`notice ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
      <span>{notice.text}</span>
      <button onClick={clearNotice} aria-label="Dismiss message">×</button>
    </div>
  )
}
