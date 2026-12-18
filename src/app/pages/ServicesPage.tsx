import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowIcon, ContactBand, Kicker, PageHero, Split } from '../components'
import { carePlans, carePlansNote, customSystems, packages } from '../data'

export default function ServicesPage() {
  const [active, setActive] = useState(1)
  const current = packages[active]
  return (
    <>
      <PageHero
        index="01"
        eyebrow="Services & pricing"
        title="Websites that work for your business."
        intro="Three fixed-scope website packages priced in South African Rand, with optional monthly care plans. Domain, hosting and third-party subscriptions are paid directly to providers. 50% deposit, 50% before handover."
      />

      <section className="finder section">
        <div className="wrap finder__grid">
          <div>
            <Kicker index="A">Find your package</Kicker>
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
            <Kicker index="B">Monthly care plans</Kicker>
            <h2 data-reveal="words"><Split text="Keep your site healthy." /></h2>
            <p data-reveal>Optional ongoing maintenance after your post-launch support window.</p>
          </div>
          <ol className="principle-grid care-grid" data-reveal="stagger">
            {carePlans.map((plan) => (
              <li key={plan.name}>
                <span className="principle-grid__no">{plan.number}</span>
                <p className="care-card__price">{plan.price} <span className="mono">{plan.cadence}</span></p>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </li>
            ))}
          </ol>
          <p className="care-note" data-reveal>{carePlansNote}</p>
        </div>
      </section>

      <section id="software" className="section section--rule engagement">
        <div className="wrap engagement__grid">
          <div>
            <Kicker index="C">Beyond websites</Kicker>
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
