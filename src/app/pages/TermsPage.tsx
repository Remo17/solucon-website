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
            of {registeredAddress}. Contact: {company.email} or {company.phoneInternational}.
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
            within 14 days. Custom software is quoted after discovery.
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
            After full payment, you receive the rights needed to use the agreed deliverable. Solucon retains
            ownership of its reusable libraries, components, tooling and non-client-specific patterns.
            Third-party fonts, stock, plugins and platform licences remain subject to their own terms.
          </p>

          <Kicker index="07">Care plans</Kicker>
          <p>
            Care plans are optional, billed as published, and cover websites built by Solucon. Unused hours
            do not roll over. An Annual Care Plan bills 10 months for 12 months of cover. Hosting and
            third-party licences are excluded unless agreed otherwise.
          </p>

          <Kicker index="08">Liability</Kicker>
          <p>
            The website is provided as information about the studio. To the extent permitted by South African
            law, the company is not liable for indirect or consequential loss arising from use of the site.
            Project liability is limited to the fees paid for the affected engagement, except where the law
            does not allow that limit.
          </p>

          <Kicker index="09">Governing law</Kicker>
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
