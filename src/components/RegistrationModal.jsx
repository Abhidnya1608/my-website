import { forwardRef, useState } from 'react'
import {
  MAX_TEAM_MEMBERS, REGISTRATION_ENDPOINT, STORAGE_KEY, getCategory, teamSizeLabel,
} from '../data/competitions.js'

// Competition registration. Fully separate from any website account: no login, no site signup.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[0-9\s-]{10,15}$/

// How many team members (including the contact person) the form allows.
function sizeLimits({ teamSize }) {
  const min = Math.max(teamSize?.min || 2, 2)
  const max = Math.min(teamSize?.max || MAX_TEAM_MEMBERS, MAX_TEAM_MEMBERS)
  return { min, max: Math.max(min, max), fixed: !!(teamSize?.min && teamSize?.min === teamSize?.max) }
}

function Field({ label, error, children, wide }) {
  return (
    <label className={`field${wide ? ' wide' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <em className="field-err" role="alert">{error}</em>}
    </label>
  )
}

function ExtraInput({ f, value, onChange, error }) {
  const common = { value: value ?? '', onChange: e => onChange(e.target.value), required: !!f.required, placeholder: f.placeholder }
  let input
  if (f.type === 'textarea') input = <textarea rows="3" {...common} />
  else if (f.type === 'select') input = (
    <select {...common}><option value="">Select…</option>{f.options.map(o => <option key={o}>{o}</option>)}</select>
  )
  else input = <input type={f.type === 'number' ? 'number' : 'text'} {...common} />
  return <Field label={f.label} error={error}>{input}</Field>
}

function Form({ competition, onDone }) {
  const reg = competition.registration
  const category = getCategory(competition.categoryId)
  const fields = reg.extraFields || []
  const entryFields = fields.filter(f => f.scope !== 'member')
  const memberFields = fields.filter(f => f.scope === 'member')

  const [mode, setMode] = useState(reg.mode === 'choice' ? 'individual' : reg.mode)
  const isTeam = mode === 'team'
  const limits = sizeLimits(reg)

  const [data, setData] = useState({ teamName: '', college: '', name: '', email: '', phone: '' })
  const [extras, setExtras] = useState({})
  const [lead, setLead] = useState({})                                   // member-scope fields of the contact person
  const [members, setMembers] = useState(() => Array.from({ length: limits.min - 1 }, () => ({ name: '' })))
  const [errors, setErrors] = useState({})
  const [receipt, setReceipt] = useState(null)
  const [busy, setBusy] = useState(false)

  const set = (k, v) => setData(d => ({ ...d, [k]: v }))
  const setMember = (i, patch) => setMembers(m => m.map((x, j) => (j === i ? { ...x, ...patch } : x)))

  function validate() {
    const e = {}
    if (isTeam && !data.teamName.trim()) e.teamName = 'Enter a team name'
    if (!data.name.trim()) e.name = isTeam ? 'Enter the team lead’s name' : 'Enter your name'
    if (!data.college.trim()) e.college = 'Enter your college name'
    if (!EMAIL.test(data.email.trim())) e.email = 'Enter a valid email address'
    if (!PHONE.test(data.phone.trim())) e.phone = 'Enter a valid phone number (10–15 digits)'
    entryFields.forEach(f => { if (f.required && !String(extras[f.name] ?? '').trim()) e[`x-${f.name}`] = 'Required' })
    memberFields.forEach(f => { if (f.required && !String(lead[f.name] ?? '').trim()) e[`lead-${f.name}`] = 'Required' })
    if (isTeam) members.forEach((m, i) => {
      if (!m.name.trim()) e[`m-${i}`] = 'Enter the member’s name'
      memberFields.forEach(f => { if (f.required && !String(m[f.name] ?? '').trim()) e[`m-${i}-${f.name}`] = 'Required' })
    })
    return e
  }

  async function submit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      document.querySelector('.reg-form [role="alert"]')?.closest('label')?.scrollIntoView({ block: 'center' })
      return
    }
    const entry = {
      ref: `TT27-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      competitionId: competition.id, competition: competition.name, category: category.name,
      type: mode,
      teamName: isTeam ? data.teamName.trim() : null,
      college: data.college.trim(),
      contact: { name: data.name.trim(), email: data.email.trim(), phone: data.phone.trim(), ...lead },
      members: isTeam ? members.map(m => ({ ...m, name: m.name.trim() })) : [],
      extra: extras,
    }
    setBusy(true)
    try {
      if (REGISTRATION_ENDPOINT) {
        const res = await fetch(REGISTRATION_ENDPOINT, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry),
        })
        if (!res.ok) throw new Error('Server rejected the registration')
      }
      try {
        const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...all, entry]))
      } catch { /* storage unavailable: the registration itself still succeeded */ }
      setReceipt(entry)
    } catch (err) {
      setErrors({ form: 'Could not submit right now. Please try again in a moment.' })
    } finally { setBusy(false) }
  }

  if (receipt) {
    return (
      <div className="reg-done">
        <div className="tick" aria-hidden="true">✓</div>
        <h3>Registration received</h3>
        <p>{receipt.type === 'team' ? `Team ${receipt.teamName}` : receipt.contact.name} is registered for <b>{competition.name}</b>.</p>
        <p className="ref">Reference: <b>{receipt.ref}</b></p>
        <p className="muted">Keep this reference. Schedule and venue details will be shared with the contact details you gave.</p>
        <button className="btn-solid" onClick={onDone}>Done</button>
      </div>
    )
  }

  return (
    <form className="reg-form" onSubmit={submit} noValidate>
      <p className="muted">No website account needed. Competition registration is separate from the TECHITHON site.</p>
      <p className="muted"><b>Team size:</b> {teamSizeLabel(reg)}</p>

      {reg.mode === 'choice' && (
        <div className="seg" role="radiogroup" aria-label="Registration type">
          {['individual', 'team'].map(m => (
            <button type="button" key={m} role="radio" aria-checked={mode === m}
              className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
              {m === 'individual' ? 'Individual' : 'Team'}
            </button>
          ))}
        </div>
      )}

      <div className="fields">
        {isTeam && <Field label="Team name *" error={errors.teamName} wide>
          <input value={data.teamName} onChange={e => set('teamName', e.target.value)} autoComplete="off" />
        </Field>}

        <Field label={isTeam ? 'Team lead name *' : 'Full name *'} error={errors.name}>
          <input value={data.name} onChange={e => set('name', e.target.value)} autoComplete="name" />
        </Field>
        <Field label="College name *" error={errors.college}>
          <input value={data.college} onChange={e => set('college', e.target.value)} autoComplete="organization" />
        </Field>
        <Field label="Email *" error={errors.email}>
          <input type="email" value={data.email} onChange={e => set('email', e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Phone *" error={errors.phone}>
          <input type="tel" inputMode="tel" value={data.phone} onChange={e => set('phone', e.target.value)} autoComplete="tel" />
        </Field>

        {memberFields.map(f => (
          <ExtraInput key={f.name} f={{ ...f, label: isTeam ? `${f.label} (team lead)` : f.label }}
            value={lead[f.name]} onChange={v => setLead(l => ({ ...l, [f.name]: v }))} error={errors[`lead-${f.name}`]} />
        ))}
        {entryFields.map(f => (
          <ExtraInput key={f.name} f={f} value={extras[f.name]} onChange={v => setExtras(x => ({ ...x, [f.name]: v }))} error={errors[`x-${f.name}`]} />
        ))}
      </div>

      {isTeam && (
        <fieldset className="members">
          <legend>Team members <small>(besides the team lead)</small></legend>
          {members.map((m, i) => (
            <div className="member" key={i}>
              <Field label={`Member ${i + 2} name *`} error={errors[`m-${i}`]}>
                <input value={m.name} onChange={e => setMember(i, { name: e.target.value })} />
              </Field>
              {memberFields.map(f => (
                <ExtraInput key={f.name} f={f} value={m[f.name]} onChange={v => setMember(i, { [f.name]: v })} error={errors[`m-${i}-${f.name}`]} />
              ))}
              {!limits.fixed && members.length > limits.min - 1 && (
                <button type="button" className="link-btn" onClick={() => setMembers(ms => ms.filter((_, j) => j !== i))}>Remove</button>
              )}
            </div>
          ))}
          {!limits.fixed && members.length < limits.max - 1 && (
            <button type="button" className="btn-ghost" onClick={() => setMembers(ms => [...ms, { name: '' }])}>+ Add member</button>
          )}
        </fieldset>
      )}

      {errors.form && <p className="field-err" role="alert">{errors.form}</p>}
      <div className="modal-actions">
        <button className="btn-solid" disabled={busy}>{busy ? 'Submitting…' : 'Submit registration'}</button>
        <button type="button" className="btn-ghost" onClick={onDone}>Cancel</button>
      </div>
    </form>
  )
}

const RegistrationModal = forwardRef(function RegistrationModal({ competition, session }, ref) {
  const close = () => ref.current.close()
  return (
    <dialog ref={ref} className="modal reg-modal" aria-labelledby="reg-title"
      onClick={e => { if (e.target === ref.current) close() }}>
      {competition && (
        <div className="modal-body reg-body">
          <button className="modal-close" onClick={close} aria-label="Close">×</button>
          <span className="event-tag">{getCategory(competition.categoryId).name} · Registration</span>
          <h3 id="reg-title">{competition.name}</h3>
          {/* `session` changes on every open, so the form always starts fresh */}
          <Form key={`${competition.id}-${session}`} competition={competition} onDone={close} />
        </div>
      )}
    </dialog>
  )
})

export default RegistrationModal
