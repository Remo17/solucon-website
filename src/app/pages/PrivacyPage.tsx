import { Link } from 'react-router'
import { ContactBand, Kicker, PageHero } from '../components'
import { company, registeredAddress } from '../company'

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        index="08"
        eyebrow="Privacy"
        title="POPIA privacy policy."
        intro={`${company.legalName}, trading as ${company.tradingName}, is the responsible party for personal information collected through this website and related correspondence.`}
      />
      <section className="legal-page section">
        <div className="wrap legal-copy">
          <Kicker index="01">Responsible party</Kicker>
          <p>
            {company.legalName}, registration number {company.registrationNumber}, of {registeredAddress}.
            Telephone: {company.phoneInternational}. The Information Officer is reachable at{' '}
            <a href={`mailto:${company.email}`}>{company.email}</a> or {company.phoneInternational}.{' '}
            {company.vatNote}. Commercial engagement terms, including cancellation, acceptance, intellectual
            property and liability, are published on the <Link className="link-underline" to="/terms">terms page</Link>.
          </p>

          <Kicker index="02">What we collect</Kicker>
          <p>
            We collect the personal information you choose to send: your name, email address, organisation,
            phone number if you call or WhatsApp Business, and the contents of a project or partner brief.
            Server logs from the hosting provider may include IP address, browser type and requested pages.
          </p>

          <Kicker index="03">Why we use it</Kicker>
          <p>
            We use this information to reply to you, prepare quotes, deliver contracted work, keep accounts
            and meet legal duties. We do not sell personal information. We do not use this website to run
            advertising profiles.
          </p>

          <Kicker index="04">Lawful basis</Kicker>
          <p>
            Under the Protection of Personal Information Act, 2013, we process information because you asked
            us to take steps before a contract, because a contract requires it, because we have a legal duty,
            or because we have a legitimate interest in operating the studio and answering enquiries.
          </p>

          <Kicker index="05">Operators and sharing</Kicker>
          <p>
            Hosting, email and form providers may process information on our behalf. We share information
            only where needed to deliver the service, comply with law, or protect rights. If a form endpoint
            is configured, the brief is transmitted to that service so we can receive it.
          </p>

          <Kicker index="06">Cross-border work</Kicker>
          <p>
            Solucon serves clients in South Africa, the United Kingdom and the United States. Where UK GDPR
            or a US data processing agreement is required for a specific engagement, we can make those terms
            available on request before work starts.
          </p>

          <Kicker index="07">Retention and security</Kicker>
          <p>
            Enquiry correspondence is kept for as long as needed to respond and, if work proceeds, for the
            life of the engagement plus any period required by tax or company law. We use reasonable
            technical and organisational measures, including HTTPS and access control on studio accounts.
          </p>

          <Kicker index="08">Your rights</Kicker>
          <p>
            You may ask to access, correct or delete personal information, object to certain processing, or
            lodge a complaint with the Information Regulator of South Africa. Contact the Information Officer
            at {company.email} or {company.phoneInternational}.
          </p>

          <Kicker index="09">Updates</Kicker>
          <p>
            This policy may be updated when the website or our processing changes. The current version is
            published on this page. Related terms are on the <Link className="link-underline" to="/terms">terms page</Link>.
          </p>
        </div>
      </section>
      <ContactBand title="Questions about personal information?" />
    </>
  )
}
