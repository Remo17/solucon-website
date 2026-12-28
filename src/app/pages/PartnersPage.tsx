import { Link } from 'react-router'
import { ArrowIcon, ContactBand, Kicker, PageHero, Split } from '../components'
import { company } from '../company'
import {
  partnerCapabilities,
  partnerCoverageHours,
  partnerRateNote,
  partnerRates,
  partnerSlaIntro,
  partnerSlaTiers,
  partnerWorkflow,
} from '../data'

export default function PartnersPage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Agency partners"
        title="White-label overflow for agencies."
        intro="Solucon supports US, UK and South African agencies with React, TypeScript, Firebase, Framer and EdTech delivery, under your client relationship."
        aside={
          <a className="button button--signal" href={`mailto:${company.partnersEmail}`}>
            {company.partnersEmail} <ArrowIcon />
          </a>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="01">Capacity</Kicker>
            <h2 data-reveal="words"><Split text="Overflow that stays behind your brand." /></h2>
            <p data-reveal>We take scoped production work. You keep the client conversation.</p>
          </div>
          <ol className="partner-grid" data-reveal="stagger">
            {partnerCapabilities.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <div className="section-head section-head--light">
            <Kicker index="02" tone="light">How partner work runs</Kicker>
            <h2 data-reveal="words"><Split text="NDA first. Then a quiet delivery rhythm." /></h2>
          </div>
          <ol className="partner-grid partner-grid--dark" data-reveal="stagger">
            {partnerWorkflow.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="03">Partner response targets</Kicker>
            <h2 data-reveal="words"><Split text="Published SAST weekday coverage." /></h2>
            <p data-reveal>
              Published coverage hours: {partnerCoverageHours} {partnerSlaIntro}
            </p>
          </div>
          <ol className="partner-grid partner-grid--sla" data-reveal="stagger">
            {partnerSlaTiers.map(([title, scope, target]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{scope}. {target}.</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="04">Benchmark rate card</Kicker>
            <h2 data-reveal="words"><Split text="Published partner rates." /></h2>
            <p data-reveal>{partnerRateNote}</p>
          </div>
          <div className="rate-table" data-reveal>
            <div className="rate-table__head" aria-hidden="true">
              <span>Engagement</span>
              <span>ZAR</span>
              <span>USD</span>
              <span>GBP</span>
            </div>
            {partnerRates.map((rate) => (
              <article key={rate.name} className="rate-table__row">
                <div>
                  <h3>{rate.name}</h3>
                  <p>{rate.note}</p>
                </div>
                <strong>{rate.zar}</strong>
                <span>{rate.usd}</span>
                <span>{rate.gbp}</span>
              </article>
            ))}
          </div>
          <div className="partner-cta" data-reveal>
            <p>Send a partner brief to {company.partnersEmail}. A mutual NDA is required before client material is shared.</p>
            <div className="contact-cta-row">
              <a className="button button--signal" href={`mailto:${company.partnersEmail}`}>
                Email partners <ArrowIcon />
              </a>
              <Link className="button button--outline" to="/contact">
                Open the partner brief <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ContactBand title="Need overflow capacity this month?" />
    </>
  )
}
