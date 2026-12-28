import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowIcon, Kicker, PageHero } from '../components'
import { company, registeredAddressLines, roleEmails, whatsappPrefill } from '../company'
import { customSystems, packages, starterOffers } from '../data'

const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim()
const calcomUrl = import.meta.env.VITE_CALCOM_URL?.trim()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'sending' | 'sent' | 'draft' | 'error'

function buildBody(data: FormData) {
  return [
    `Brief type: ${String(data.get('kind') || 'Project')}`,
    `Name: ${String(data.get('name')).trim()}`,
    `Email: ${String(data.get('email')).trim()}`,
    `Company: ${String(data.get('company') || 'Not supplied').trim()}`,
    `Market: ${String(data.get('market') || 'Not supplied')}`,
    `Area: ${String(data.get('area') || 'Not sure yet')}`,
    `Timeline: ${String(data.get('timeline') || 'Not supplied').trim()}`,
    `Budget: ${String(data.get('budget') || 'Not supplied').trim()}`,
    '',
    String(data.get('brief')).trim(),
  ].join('\n')
}

export default function ContactPage() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const whatsappHref = useMemo(
    () => whatsappPrefill('Hello Solucon, I would like to discuss a project or agency partnership.'),
    [],
  )
  const bookingHref = calcomUrl || `mailto:${company.email}?subject=${encodeURIComponent('15-minute introduction call')}`

  async function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const brief = String(data.get('brief') || '').trim()
    if (name.length < 2) {
      setError('Please enter your name.')
      setStatus('error')
      return
    }
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      setStatus('error')
      return
    }
    if (brief.length < 20) {
      setError('Please describe the work in at least 20 characters.')
      setStatus('error')
      return
    }
    setError('')
    const body = buildBody(data)
    const subject = `${String(data.get('kind') || 'Project')} brief: Solucon`

    if (endpoint) {
      setStatus('sending')
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            kind: data.get('kind'),
            name,
            email,
            company: String(data.get('company') || '').trim(),
            market: data.get('market'),
            area: data.get('area'),
            timeline: String(data.get('timeline') || '').trim(),
            budget: String(data.get('budget') || '').trim(),
            brief,
          }),
        })
        if (!response.ok) throw new Error('Request failed')
        setStatus('sent')
        form.reset()
        return
      } catch {
        setStatus('error')
        setError(`The form service did not accept the brief. Email ${company.email} or use the draft fallback below.`)
      }
    }

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('draft')
  }

  return (
    <>
      <PageHero
        index="04"
        eyebrow="Contact"
        title="Let’s solve something that matters."
        intro="Send a project brief or an agency partner brief. You can also call, WhatsApp Business, or book a 15-minute introduction."
      />
      <section className="contact-page section">
        <div className="wrap contact-page__grid">
          <aside className="contact-side">
            <Kicker index="Direct">Call, WhatsApp or email</Kicker>
            <a className="contact-side__email" href={`mailto:${company.email}`}>{company.email}</a>
            <ul className="contact-channels">
              <li>
                <span className="mono">Phone</span>
                <a href={`tel:${company.phoneTel}`}>{company.phoneLocal}</a>
              </li>
              <li>
                <span className="mono">WhatsApp Business</span>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">{company.phoneLocal}</a>
              </li>
              <li>
                <span className="mono">15-minute booking</span>
                <a href={bookingHref} target={calcomUrl ? '_blank' : undefined} rel={calcomUrl ? 'noopener noreferrer' : undefined}>
                  {calcomUrl ? 'Book on Cal.com' : `Email ${company.email} to book`}
                </a>
              </li>
            </ul>
            <div className="contact-cta-row">
              <a className="button button--signal" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp Business <ArrowIcon direction="up-right" />
              </a>
              <a className="button button--outline" href={bookingHref} target={calcomUrl ? '_blank' : undefined} rel={calcomUrl ? 'noopener noreferrer' : undefined}>
                Book 15 minutes <ArrowIcon />
              </a>
            </div>
            <ul className="role-emails">
              {roleEmails.map((role) => (
                <li key={role.email}>
                  <span className="mono">{role.label}</span>
                  <a href={`mailto:${role.email}`}>{role.email}</a>
                </li>
              ))}
            </ul>
            <p className="contact-side__address">
              {registeredAddressLines.map((line) => <span key={line}>{line}<br /></span>)}
            </p>
            <p className="contact-side__legal">
              {company.legalName}<br />
              Reg. No. {company.registrationNumber}<br />
              Phone {company.phoneInternational}<br />
              {company.email}<br />
              {company.vatNote}.<br />
              <Link className="link-underline" to="/company">Company information</Link>
            </p>
          </aside>

          <form className="contact-form" onSubmit={submitBrief} noValidate aria-describedby="enquiry-help">
            <p className="form-note form-note--lead" id="enquiry-help">
              {endpoint
                ? 'This form sends a structured brief to Solucon. If the form service is unavailable, you can still prepare an email draft.'
                : 'This form prepares a draft in your email app. Nothing is stored on this website until you send that email yourself.'}
            </p>
            <fieldset className="chips">
              <legend>Brief type</legend>
              {['Project', 'Agency partner'].map((label) => (
                <label key={label}>
                  <input type="radio" name="kind" value={label} defaultChecked={label === 'Project'} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <div className="field-row">
              <label className="field">
                <span>Your name</span>
                <input required name="name" type="text" autoComplete="name" maxLength={120} placeholder="How should we address you?" />
              </label>
              <label className="field">
                <span>Email address</span>
                <input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" />
              </label>
            </div>
            <label className="field">
              <span>Company or organisation <em>(optional)</em></span>
              <input name="company" type="text" autoComplete="organization" maxLength={160} placeholder="Where do you work?" />
            </label>
            <fieldset className="chips">
              <legend>Market <em>(optional)</em></legend>
              {['South Africa', 'United Kingdom', 'United States', 'Other'].map((label) => (
                <label key={label}>
                  <input type="radio" name="market" value={label} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="chips">
              <legend>Closest area <em>(optional)</em></legend>
              {[
                ...starterOffers.map((offer) => offer.name),
                ...packages.map((pkg) => `${pkg.name} website`),
                ...customSystems.map((item) => item.title),
                'Agency overflow',
                'Not sure yet',
              ].map((label) => (
                <label key={label}>
                  <input type="radio" name="area" value={label} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <div className="field-row">
              <label className="field">
                <span>Timeline <em>(optional)</em></span>
                <input name="timeline" type="text" maxLength={80} placeholder="For example, 4 weeks" />
              </label>
              <label className="field">
                <span>Budget <em>(optional)</em></span>
                <input name="budget" type="text" maxLength={80} placeholder="If known" />
              </label>
            </div>
            <label className="field">
              <span>What can we help with?</span>
              <textarea required name="brief" rows={6} maxLength={1500} placeholder="What do you need to improve? Include goals, constraints and any partner requirements." />
            </label>
            <p className="form-note">Please don’t include passwords, financial details or other sensitive information.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-submit">
              <button className="button button--signal button--large" type="submit" disabled={status === 'sending'}>
                {endpoint ? (status === 'sending' ? 'Sending brief' : 'Send brief') : 'Prepare email draft'} <ArrowIcon />
              </button>
              <p className={`form-note ${status === 'sent' ? 'form-note--success' : ''}`} role="status">
                {status === 'sent' && 'Your brief has been sent. We will reply by email.'}
                {status === 'draft' && `Your email app has been requested. Nothing has been sent yet. If no draft appeared, email ${company.email} directly.`}
                {status === 'idle' && `No email app set up? Email ${company.email} from your usual webmail.`}
                {status === 'sending' && 'Sending your brief.'}
                {status === 'error' && `You can still email ${company.email} directly.`}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
