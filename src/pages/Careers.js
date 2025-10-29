import { useId, useMemo, useState } from 'react'

const OPEN_ROLES = [
  {
    id: 'rn-1',
    title: 'Registered Nurse (Primary Care)',
    location: 'Seattle, WA (Hybrid)',
    type: 'Full-time',
    summary:
      'Provide patient-centered nursing care, triage, education, and care coordination.',
  },
  {
    id: 'fp-md-1',
    title: 'Family Medicine Physician',
    location: 'Seattle, WA (Onsite)',
    type: 'Full-time',
    summary:
      'Deliver comprehensive primary care, preventive services, and chronic disease management.',
  },
  {
    id: 'psyc-1',
    title: 'Behavioral Health Therapist',
    location: 'Remote (WA only)',
    type: 'Part-time',
    summary:
      'Provide short-term counseling, screenings, and collaborative care interventions.',
  },
]

export default function Careers() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    cover: '',
    resume: null,
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [touched, setTouched] = useState({})
  const roleId = useId()
  const roles = useMemo(() => OPEN_ROLES, [])

  function onChange(e) {
    const { name, value, type, checked, files } = e.target
    const newValue = type === 'checkbox' ? checked : type === 'file' ? files?.[0] ?? null : value
    
    setForm((f) => ({
      ...f,
      [name]: newValue,
    }))

    // Clear error for this field when user starts typing/changing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // Real-time validation for specific fields
    if (touched[name]) {
      validateField(name, newValue)
    }
  }

  function onBlur(e) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    validateField(name, form[name])
  }

  function validateField(fieldName, value) {
    let error = ''
    
    switch (fieldName) {
      case 'name':
        if (!value || !value.toString().trim()) {
          error = 'Full name is required.'
        }
        break
      case 'email':
        if (!value || !value.toString().trim()) {
          error = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please enter a valid email address.'
        }
        break
      case 'role':
        if (!value) {
          error = 'Please select a position.'
        }
        break
      case 'cover':
        if (!value || !value.toString().trim()) {
          error = 'Please include a brief cover letter.'
        }
        break
      case 'resume':
        if (!value) {
          error = 'Please attach your resume (PDF or DOCX).'
        } else if (value.type && !['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(value.type)) {
          error = 'Please upload a PDF or DOCX file.'
        }
        break
      case 'consent':
        if (!value) {
          error = 'Please consent to the processing of your application.'
        }
        break
    }

    setErrors(prev => ({
      ...prev,
      [fieldName]: error
    }))

    return error
  }

  function validate() {
    const fieldErrors = {}
    let hasErrors = false

    // Validate all required fields
    const fieldsToValidate = ['name', 'email', 'role', 'cover', 'resume', 'consent']
    
    fieldsToValidate.forEach(field => {
      const error = validateField(field, form[field])
      if (error) {
        fieldErrors[field] = error
        hasErrors = true
      }
    })

    setErrors(fieldErrors)
    setTouched(fieldsToValidate.reduce((acc, field) => ({ ...acc, [field]: true }), {}))
    
    return !hasErrors
  }

  async function onSubmit(e) {
    e.preventDefault()
    
    if (!validate()) {
      setStatus({ state: 'error', message: 'Please correct the errors below and try again.' })
      return
    }

    try {
      setStatus({ state: 'loading', message: 'Submitting application...' })
      await new Promise((res) => setTimeout(res, 1000))
      setStatus({ state: 'success', message: 'Application submitted successfully. We will follow up via email.' })
      setForm({ name: '', email: '', phone: '', role: '', cover: '', resume: null, consent: false })
      setErrors({})
      setTouched({})
    } catch {
      setStatus({ state: 'error', message: 'Submission failed. Please try again later.' })
    }
  }

  return (
    <section className="stack">
      <p className="tag">Now hiring</p>
      <h1 className="text-gradient">Careers at Evergreen Health</h1>
      <p>
        Join a mission-driven team delivering equitable, evidence-based care. We offer
        comprehensive benefits, collaborative teams, and growth opportunities.
      </p>

      <h2 className="text-accent">Open Roles</h2>
      <div className="stack">
        {roles.map((r) => (
          <article className="card" key={r.id}>
            <h3 className="text-accent-2">{r.title}</h3>
            <p className="muted">{r.location} • {r.type}</p>
            <p>{r.summary}</p>
            <a className="btn small" href="#apply">Apply now</a>
          </article>
        ))}
      </div>

      <h2 id="apply" style={{ color: 'var(--brand-3)' }}>Apply</h2>
      <form className="form card" onSubmit={onSubmit} noValidate>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input 
              id="name" 
              name="name" 
              value={form.name} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.name ? 'error' : ''}
              required 
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              value={form.email} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.email ? 'error' : ''}
              required 
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor={roleId}>Position</label>
            <select 
              id={roleId} 
              name="role" 
              value={form.role} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.role ? 'error' : ''}
              required
            >
              <option value="">Select a role</option>
              {roles.map((r) => (
                <option value={r.id} key={r.id}>{r.title}</option>
              ))}
            </select>
            {errors.role && <span className="field-error">{errors.role}</span>}
          </div>
          <div className="field">
            <label htmlFor="phone">Phone (optional)</label>
            <input 
              id="phone" 
              name="phone" 
              value={form.phone} 
              onChange={onChange}
              onBlur={onBlur}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="cover">Cover letter</label>
          <textarea 
            id="cover" 
            name="cover" 
            rows="6" 
            value={form.cover} 
            onChange={onChange}
            onBlur={onBlur}
            className={errors.cover ? 'error' : ''}
            required 
          />
          {errors.cover && <span className="field-error">{errors.cover}</span>}
        </div>

        <div className="field">
          <label htmlFor="resume">Resume (PDF or DOCX)</label>
          <input 
            id="resume" 
            name="resume" 
            type="file" 
            accept=".pdf,.doc,.docx" 
            onChange={onChange}
            onBlur={onBlur}
            className={errors.resume ? 'error' : ''}
            required 
          />
          {form.resume && <p className="small muted">Selected: {form.resume.name}</p>}
          {errors.resume && <span className="field-error">{errors.resume}</span>}
        </div>

        <div className="field checkbox">
          <input 
            id="consent" 
            name="consent" 
            type="checkbox" 
            checked={form.consent} 
            onChange={onChange}
            onBlur={onBlur}
            className={errors.consent ? 'error' : ''}
          />
          <label htmlFor="consent">I consent to the processing of my application data.</label>
          {errors.consent && <span className="field-error">{errors.consent}</span>}
        </div>

        <div className="button-row">
          <button className="btn primary" type="submit" disabled={status.state === 'loading'}>
            {status.state === 'loading' ? 'Submitting...' : 'Submit application'}
          </button>
        </div>

        <div aria-live="polite" className={`status ${status.state}`}>
          {status.message}
        </div>
      </form>
    </section>
  )
}
