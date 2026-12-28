import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowIcon, ContactBand, Kicker, PackageIcon, PageHero, Split } from '../components'
import { carePlans, carePlansNote, customSystems, engagementTerms, packages, starterOffers } from '../data'

export default function ServicesPage() {
  const [active, setActive] = useState(1)
  const current = packages[active]
  return (
    <>
      <PageHero
        index="01"
        eyebrow="Services & pricing"
        title="Websites that work for your business."
        intro="Paid discovery, a digital foundation setup, and three website packages priced in South African Rand. Domain, hosting and third-party subscriptions are paid directly to providers."
      />

      <section className="section" id="starters">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="A">Start here</Kicker>
            <h2 data-reveal="words"><Split text="Discovery and foundation first." /></h2>
            <p data-reveal>Use these when the website package is not yet the right first step.</p>
          </div>
          <ol className="starter-cards" data-reveal="stagger">
            {starterOffers.map((offer) => (
              <li key={offer.slug} id={offer.slug} className="pkg-card">
                <div className="pkg-card__top">
                  <span className="mono pkg-card__index">{offer.name}</span>
                  <div className="pkg-card__price-wrap">
                    <span className="pkg-card__price">{offer.price}</span>
                    <span className="mono pkg-card__note">{offer.priceNote}</span>
                  </div>
                </div>
                <p className="pkg-card__desc">{offer.summary}</p>
                <ul className="starter-includes">
                  {offer.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {offer.excludes && (
                  <>
                    <span className="mono starter-label">Not included</span>
                    <ul className="starter-excludes">
                      {offer.excludes.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </>
                )}
                {offer.notes && (
                  <ul className="starter-notes">
                    {offer.notes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                <Link className="button button--ink pkg-card__cta" to="/contact">
                  Ask about {offer.name} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pkg-showcase" aria-labelledby="packages-heading">
        <div className="wrap">
          <div className="pkg-showcase__head">
            <Kicker tone="light">Packages</Kicker>
            <h2 id="packages-heading">Pick the right starting point.</h2>
          </div>
          <div className="pkg-cards">
            {packages.map((pkg) => (
              <article
                key={pkg.slug}
                className={`pkg-card ${pkg.recommended ? 'pkg-card--featured' : ''}`}
              >
                <div className="pkg-card__top">
                  <span className="pkg-card__icon" aria-hidden="true">
                    <PackageIcon slug={pkg.slug} />
                  </span>
                  <div className="pkg-card__price-wrap">
                    <span className="pkg-card__price">{pkg.price}</span>
                    <span className="mono pkg-card__note">{pkg.priceNote}</span>
                  </div>
                </div>
                <div className="pkg-card__title-row">
                  <h3>{pkg.name}</h3>
                  {pkg.recommended && (
                    <span className="mono pkg-card__badge">Recommended</span>
                  )}
                </div>
                <p className="pkg-card__summary">{pkg.bestFor} · Delivery: {pkg.delivery}</p>
                <p className="pkg-card__desc">{pkg.need}</p>
                <a
                  className={`button pkg-card__cta ${pkg.recommended ? 'button--signal' : 'button--ink'}`}
                  href={`#${pkg.slug}`}
                  onClick={() => setActive(packages.indexOf(pkg))}
                >
                  See what’s included <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="finder section">
        <div className="wrap finder__grid">
          <div>
            <Kicker index="B">Find your package</Kicker>
            <h2 className="finder__title">Which of these sounds familiar?</h2>
            <div className="finder__options" role="group" aria-label="Choose the statement closest to your situation">
              {packages.map((pkg, i) => (
                <button
                  key={pkg.slug}
                  type="button"
                  className="finder__option"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  <span className="mono">{pkg.number}</span>
                  {pkg.need}
                </button>
              ))}
            </div>
          </div>
          <div className="finder__result" aria-live="polite" key={current.slug}>
            <span className="mono">{current.recommended ? 'Recommended' : 'Selected package'}</span>
            <h3>{current.name}</h3>
            <p className="finder__price">{current.price} <span className="mono">{current.priceNote}</span></p>
            <p>{current.bestFor} · Delivery: {current.delivery}</p>
            <a className="link-underline" href={`#${current.slug}`}>Read the detail</a>
          </div>
        </div>
      </section>

      <section id="websites" className="service-chapters">
        {packages.map((pkg, i) => (
          <article id={pkg.slug} className={`chapter chapter--${i % 2 ? 'ink' : 'paper'}`} key={pkg.slug}>
            <div className="wrap chapter__grid">
              <div className="chapter__index" data-reveal="words" aria-hidden="true"><Split text={pkg.number} /></div>
              <div className="chapter__body">
                <Kicker tone={i % 2 ? 'light' : undefined}>
                  {pkg.bestFor}{pkg.recommended ? ' · Recommended' : ''} · {pkg.delivery}
                </Kicker>
                <h2 data-reveal="words"><Split text={pkg.name} /></h2>
                <p className="chapter__price" data-reveal>
                  {pkg.price} <span className="mono">{pkg.priceNote}</span>
                </p>
                <p className="lead" data-reveal>{pkg.lead}</p>
              </div>
              <div className="chapter__aside" data-reveal>
                <p className="chapter__fit"><span className="mono">A good fit if</span>“{pkg.need}”</p>
                <span className="mono">What’s included</span>
                <ul data-reveal="stagger">
                  {pkg.includes.map((item) => {
                    const anchor =
                      item === 'Domain connection and launch'
                        ? 'domains'
                        : item === 'Business email configuration'
                          ? 'email'
                          : undefined
                    return <li key={item} id={anchor}>{item}</li>
                  })}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section id="care-plans" className="section">
        <div className="wrap">
          <div className="section-head">
            <Kicker index="C">Care plans</Kicker>
            <h2 data-reveal="words"><Split text="Keep your site healthy." /></h2>
            <p data-reveal>Optional monthly maintenance, or an Annual Care Plan billed as 10 months for 12.</p>
          </div>
          <ol className="care-cards" data-reveal="stagger">
            {carePlans.map((plan) => (
              <li key={plan.name} className="pkg-card">
                <div className="pkg-card__top">
                  <span className="mono pkg-card__index">[ {plan.number} ]</span>
                  <div className="pkg-card__price-wrap">
                    <span className="pkg-card__price">{plan.price}</span>
                    <span className="mono pkg-card__note">{plan.cadence}</span>
                  </div>
                </div>
                <h3>{plan.name}</h3>
                <p className="pkg-card__summary">Annual Care Plan: {plan.annualPrice}</p>
                <p className="pkg-card__desc">{plan.description}</p>
                <Link className="button button--ink pkg-card__cta" to="/contact">
                  Ask about {plan.name} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ol>
          <p className="care-note" data-reveal>{carePlansNote}</p>
        </div>
      </section>

      <section id="terms" className="section section--rule">
        <div className="wrap engagement__grid">
          <div>
            <Kicker index="D">Engagement terms</Kicker>
            <h2 data-reveal="words"><Split text="Clear commercial rules before work starts." /></h2>
          </div>
          <div data-reveal>
            <ul className="custom-list">
              {engagementTerms.map((term) => (
                <li key={term}><span>{term}</span></li>
              ))}
            </ul>
            <Link className="link-underline" to="/terms">Read the full website and engagement terms</Link>
          </div>
        </div>
      </section>

      <section id="software" className="section section--rule engagement">
        <div className="wrap engagement__grid">
          <div>
            <Kicker index="E">Beyond websites</Kicker>
            <h2 data-reveal="words"><Split text="Custom dashboards and integrations are quoted separately." /></h2>
          </div>
          <div data-reveal>
            <p className="lead">Custom dashboards, integrations and bespoke systems are not part of any website package. They are scoped individually and quoted after a paid discovery session.</p>
            <ul className="custom-list">
              {customSystems.map((item) => (
                <li key={item.title} id={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
            <Link className="button button--ink" to="/contact">Book a discovery conversation <ArrowIcon /></Link>
          </div>
        </div>
      </section>
      <ContactBand title="Tell us what’s slowing you down." />
    </>
  )
}
