import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [touched, setTouched] = useState({})

  function onChange(e) {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value
    
    setForm((f) => ({ ...f, [name]: newValue }))

    // Clear error for this field when user starts typing/changing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // Real-time validation for touched fields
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
        } else if (value.toString().trim().length < 2) {
          error = 'Name must be at least 2 characters long.'
        }
        break
      case 'email':
        if (!value || !value.toString().trim()) {
          error = 'Email address is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please enter a valid email address.'
        }
        break
      case 'subject':
        if (!value || !value.toString().trim()) {
          error = 'Subject is required.'
        } else if (value.toString().trim().length < 3) {
          error = 'Subject must be at least 3 characters long.'
        }
        break
      case 'message':
        if (!value || !value.toString().trim()) {
          error = 'Message is required.'
        } else if (value.toString().trim().length < 10) {
          error = 'Message should be at least 10 characters long.'
        } else if (value.toString().trim().length > 1000) {
          error = 'Message should not exceed 1000 characters.'
        }
        break
      case 'consent':
        if (!value) {
          error = 'Please consent to being contacted about your inquiry.'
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
    const fieldsToValidate = ['name', 'email', 'subject', 'message', 'consent']
    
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
      setStatus({ state: 'loading', message: 'Sending your message...' })
      await new Promise((res) => setTimeout(res, 800))
      setStatus({ state: 'success', message: 'Thanks! We will get back to you shortly.' })
      setForm({ name: '', email: '', subject: '', message: '', consent: false })
      setErrors({})
      setTouched({})
    } catch {
      setStatus({ state: 'error', message: 'Could not send message. Please try again.' })
    }
  }

  return (
    <section className="stack">
      <h1>Contact Us</h1>
      <div className="grid-2">
        <div className="card">
          <h2>Get in touch</h2>
          <p>
            Phone: <a href="tel:+11234567890">+1 (123) 456-7890</a><br />
            Email: <a href="mailto:hello@evergreenhealth.org">hello@evergreenhealth.org</a><br />
            Address: 123 Evergreen Way, Seattle, WA 98101
          </p>
          <p className="muted small">Hours: Mon–Fri 8:00 AM–6:00 PM PT</p>
          <p className="muted small">If this is an emergency, call 911 or your local emergency number.</p>
        </div>

        <form className="form card" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="c-name">Full name</label>
            <input 
              id="c-name" 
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
            <label htmlFor="c-email">Email</label>
            <input 
              id="c-email" 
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

          <div className="field">
            <label htmlFor="c-subject">Subject</label>
            <input 
              id="c-subject" 
              name="subject" 
              value={form.subject} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.subject ? 'error' : ''}
              required 
            />
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className="field">
            <label htmlFor="c-message">Message</label>
            <textarea 
              id="c-message" 
              name="message" 
              rows="6" 
              value={form.message} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.message ? 'error' : ''}
              required 
            />
            <div className="message-counter">
              <span className={form.message.length > 1000 ? 'text-error' : 'muted small'}>
                {form.message.length}/1000 characters
              </span>
            </div>
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <div className="field checkbox">
            <input 
              id="c-consent" 
              name="consent" 
              type="checkbox" 
              checked={form.consent} 
              onChange={onChange}
              onBlur={onBlur}
              className={errors.consent ? 'error' : ''}
            />
            <label htmlFor="c-consent">I consent to being contacted about my inquiry.</label>
            {errors.consent && <span className="field-error">{errors.consent}</span>}
          </div>

          <div className="button-row">
            <button className="btn primary" type="submit" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending...' : 'Send message'}
            </button>
          </div>

          <div aria-live="polite" className={`status ${status.state}`}>
            {status.message}
          </div>
        </form>
      </div>
    </section>
  )
}
