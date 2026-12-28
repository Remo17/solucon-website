import { Link } from 'react-router'
import { ContactBand, Kicker, PageHero } from '../components'
import { company, registeredAddress } from '../company'
import { engagementTerms } from '../data'

export default function TermsPage() {
  return (
    <>
      <PageHero
        index="09"
        eyebrow="Terms"
        title="Website and engagement terms."
        intro={`These terms apply to use of solucon.co.za and to work supplied by ${company.legalName}, trading as ${company.tradingName}.`}
      />
      <section className="legal-page section">
        <div className="wrap legal-copy">
          <Kicker index="01">The company</Kicker>
          <p>
            This website is operated by {company.legalName}, registration number {company.registrationNumber},
            of {registeredAddress}. Contact: {company.email} or {company.phoneInternational}.{' '}
            {company.vatNote}.
          </p>

          <Kicker index="02">Using this website</Kicker>
          <p>
            You may browse the site and send genuine enquiries. You may not attempt to disrupt the service,
            scrape it for unlawful purposes, or misrepresent your identity. Content on this site is owned by
            the company or used with permission.
          </p>

          <Kicker index="03">Quotes and discovery</Kicker>
          <p>
            Published package prices are starting commercial terms, not a binding quote until we confirm
            scope in writing. Paid Discovery is R1,500 and is credited if you approve a Solucon proposal
            within 14 days. Custom software is quoted after discovery. {company.vatNote}.
          </p>

          <Kicker index="04">Engagement rules</Kicker>
          <ul>
            {engagementTerms.map((term) => <li key={term}>{term}</li>)}
          </ul>

          <Kicker index="05">Client material</Kicker>
          <p>
            You confirm that you have the right to supply logos, copy, images and access credentials needed
            for the work. You remain responsible for the lawfulness of content you ask us to publish.
          </p>

          <Kicker index="06">Intellectual property</Kicker>
          <p>
            Upon full payment under the applicable SOW, Solucon assigns copyright in the specifically
            identified bespoke deliverables created exclusively for the client. That assignment is executed
            in writing under the agreement, consistent with section 22(3) of the Copyright Act, 1978.
            Solucon retains all pre-existing tools, methodologies, generic components, frameworks, and
            reusable libraries, and grants the client a perpetual, worldwide, royalty-free licence to use,
            maintain, and modify any retained material incorporated into the deliverable. Third-party and
            open-source components remain under their own licences.
          </p>

          <Kicker index="07">Care plans</Kicker>
          <p>
            Care plans are optional, billed as published, and cover websites built by Solucon. Unused hours
            do not roll over. An Annual Care Plan bills 10 months for 12 months of cover. Hosting and
            third-party licences are excluded unless agreed otherwise.
          </p>

          <Kicker index="08">Cancellation and deposits</Kicker>
          <p>
            If a project is cancelled, Solucon calculates the value of work performed up to the effective
            cancellation date plus any reasonable, documented, non-recoverable third-party commitments
            incurred. Payments received are reconciled against those amounts and any refundable balance is
            handled in accordance with the applicable agreement and South African consumer-protection
            legislation. Nothing in these terms limits non-excludable statutory consumer rights.
          </p>

          <Kicker index="09">Acceptance</Kicker>
          <p>
            The 5-business-day review window applies after written readiness notice against the objective
            acceptance criteria in the applicable SOW. Deemed acceptance applies only to objectively
            testable scope items where the client does not respond after that notice. Deemed acceptance
            never waives latent defects, fraud or intentional misconduct, express warranty rights, or
            statutory consumer rights.
          </p>

          <Kicker index="10">Liability</Kicker>
          <p>
            The website is provided as information about the studio. General aggregate liability is capped
            at fees paid or payable under the affected SOW and excludes indirect or consequential loss to
            the extent legally permissible. This does not exclude fraud, intentional misconduct, gross
            negligence, or liability that cannot lawfully be limited.
          </p>

          <Kicker index="11">VAT</Kicker>
          <p>{company.vatNote}.</p>

          <Kicker index="12">Governing law</Kicker>
          <p>
            These terms are governed by the laws of the Republic of South Africa. Courts of South Africa
            have jurisdiction, without limiting any mandatory consumer protection that applies to you.
            Privacy terms are set out in the <Link className="link-underline" to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </section>
      <ContactBand title="Ready to confirm a scope?" />
    </>
  )
}
