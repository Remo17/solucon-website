import { Link } from 'react-router'
import { ContactBand, Kicker, PageHero, Split } from '../components'
import { company, registeredAddressLines, roleEmails } from '../company'

const identity = [
  ['Legal name', company.legalName],
  ['Trading as', company.tradingName],
  ['Legal status', 'Private company incorporated in South Africa'],
  ['Director', `${company.director} (${company.directorRole})`],
  ['Incorporated', company.incorporatedOn],
  ['Markets', company.markets],
]

const registration = [
  ['CIPC registration number', company.registrationNumber],
  ['Enterprise number', company.enterpriseNumber],
  ['VAT status', company.vatNote],
]

export default function CompanyPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Company information"
        title="Registered details for Solucon."
        intro="Solucon is the trading name of SOLUCONZA (Pty) Ltd. These are the verified company and contact details published for clients, suppliers and anyone using this website."
      />

      <section className="company-page section">
        <div className="wrap company-page__grid">
          <div>
            <Kicker index="01">Identity</Kicker>
            <dl className="company-dl" data-reveal="stagger">
              {identity.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Kicker index="02">Registration</Kicker>
            <dl className="company-dl" data-reveal="stagger">
              {registration.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="company-page section section--rule">
        <div className="wrap company-page__grid">
          <div>
            <Kicker index="03">Registered address</Kicker>
            <address className="company-address" data-reveal>
              {registeredAddressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <p className="company-note" data-reveal>
              This is the registered physical address of {company.legalName}. Studio visits are by arrangement.
            </p>
          </div>
          <div>
            <Kicker index="04">Contact</Kicker>
            <p className="company-contact" data-reveal>
              <a className="link-underline" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <ul className="contact-channels" data-reveal>
              <li>
                <span className="mono">Phone</span>
                <a href={`tel:${company.phoneTel}`}>{company.phoneInternational}</a>
              </li>
              <li>
                <span className="mono">WhatsApp Business</span>
                <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">{company.phoneInternational}</a>
              </li>
            </ul>
            <ul className="role-emails" data-reveal>
              {roleEmails.map((role) => (
                <li key={role.email}>
                  <span className="mono">{role.label}</span>
                  <a href={`mailto:${role.email}`}>{role.email}</a>
                </li>
              ))}
            </ul>
            <p className="company-note" data-reveal>
              Call or WhatsApp Business on {company.phoneInternational}. Use the role addresses for project, support,
              partnership, billing, press or legal correspondence.
            </p>
            <Link className="button button--ink" to="/contact">
              Discuss a project
            </Link>
          </div>
        </div>
      </section>

      <section className="company-page section section--rule">
        <div className="wrap company-copy">
          <Kicker index="05">Website disclosures</Kicker>
          <h2 data-reveal="words"><Split text="How this website identifies the company." /></h2>
          <div className="company-copy__body" data-reveal>
            <p>
              {company.legalName}, trading as {company.tradingName}, is the supplier responsible for this
              website. The registration number, director and registered address above are published so visitors
              can identify the company. {company.tradingName} serves organisations in {company.markets}.{' '}
              {company.vatNote}.
            </p>
            <p>
              If you email {company.email} or another Solucon role address, or contact us on{' '}
              {company.phoneInternational} by phone or WhatsApp Business, that correspondence is used to
              reply to you and to discuss the work you asked about. See the{' '}
              <Link className="link-underline" to="/privacy">privacy policy</Link> and{' '}
              <Link className="link-underline" to="/terms">website terms</Link>.
            </p>
            <p>
              For a project brief, use the <Link className="link-underline" to="/contact">contact page</Link>.
              For company or compliance questions, email the same address and include the registration number
              if you need it on a quote or invoice.
            </p>
          </div>
        </div>
      </section>
      <ContactBand title="Need these details on a quote or invoice?" />
    </>
  )
}
