import { Link } from 'react-router'
import { ContactBand, Kicker, PageHero, Split } from '../components'
import { company } from '../company'
import { principles, team } from '../data'

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="About"
        title="Local insight. Careful execution."
        intro="Solucon is a South African technology studio building clean, dependable systems for business and education. The studio is operated by SOLUCONZA (Pty) Ltd and serves South Africa, the United Kingdom and the United States."
      />

      <section className="manifesto section">
        <div className="wrap manifesto__grid">
          <Kicker index="01">Point of view</Kicker>
          <p data-scrub>
            <Split text="The best technology disappears into the work. Our job sits where useful design, sound engineering and practical problem-solving meet, making every task clearer and every decision easier." />
          </p>
        </div>
      </section>

      <section id="team" className="team section section--paper-2">
        <div className="wrap">
          <div className="team__head">
            <div className="team__head-top">
              <span className="mono team__bracket">[ The team ]</span>
              <span className="mono team__bracket">[ 02 ]</span>
            </div>
            <div className="team__head-row">
              <div>
                <h2 data-reveal="words"><Split text="A small team, close to the work." /></h2>
                <p data-reveal>The people who scope, design and engineer every project.</p>
              </div>
              <Link className="link-underline team__cta" to="/contact">[ Start a project ]</Link>
            </div>
          </div>
          <ul className="team-bento" data-reveal="stagger">
            {team.map((m, i) => (
              <li key={m.name} className={`team-tile ${i % 2 === 1 ? 'team-tile--flip' : ''}`}>
                <figure className="team-tile__photo">
                  <span className="member__initials" aria-hidden="true">{m.name.split(' ').map((w) => w[0]).filter((c) => c === c.toUpperCase()).join('')}</span>
                  {m.image && <img src={m.image} alt={`Portrait of ${m.name}`} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.hidden = true }} />}
                </figure>
                <div className="team-tile__card">
                  <span className="mono team-tile__role">[ {m.role} ]</span>
                  <h3>{m.name}</h3>
                  {m.note && <p>{m.note}</p>}
                  {m.linkedin && (
                    <a className="link-underline team-tile__link" href={m.linkedin} target="_blank" rel="noreferrer">
                      {m.name.split(' ')[0]} on LinkedIn
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="principles section">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="03">Principles</Kicker>
            <h2 data-reveal="words"><Split text="How we show up." /></h2>
          </div>
          <ol className="principle-grid" data-reveal="stagger">
            {principles.map(([title, text], i) => (
              <li key={title}>
                <span className="principle-grid__no">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="facts section section--rule">
        <div className="wrap facts__grid" data-reveal="stagger">
          <div><span className="mono">Based in</span><strong>{company.marketingLocation}</strong></div>
          <div><span className="mono">Disciplines</span><strong>Design, engineering &amp; strategy</strong></div>
          <div><span className="mono">Works with</span><strong>Businesses, agencies &amp; educators</strong></div>
        </div>
        <div className="wrap facts__company" data-reveal>
          <div>
            <span className="mono">Registered company</span>
            <strong>{company.legalName}</strong>
            <p>Reg. No. {company.registrationNumber} · Enterprise No. {company.enterpriseNumber}</p>
          </div>
          <Link className="link-underline" to="/company">Company information</Link>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
