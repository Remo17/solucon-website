import { useState } from 'react'
import { ArrowIcon, ContactBand, Kicker, PageHero, Split } from '../components'
import { company } from '../company'
import { brandColours, founderBio, pressAssets, pressBoilerplate150, pressBoilerplate50 } from '../data'

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }
  return (
    <article className="press-copy">
      <div className="press-copy__head">
        <h3>{label}</h3>
        <button className="button button--outline" type="button" onClick={copy}>
          {copied ? 'Copied' : 'Copy'} <ArrowIcon />
        </button>
      </div>
      <p>{text}</p>
    </article>
  )
}

export default function PressPage() {
  return (
    <>
      <PageHero
        index="07"
        eyebrow="Press"
        title="Official materials for media."
        intro="Boilerplates, logo files, founder biography and the Signal and Survey colour sheet for SOLUCONZA (Pty) Ltd, trading as Solucon."
        aside={
          <a className="button button--signal" href={`mailto:${company.pressEmail}`}>
            {company.pressEmail} <ArrowIcon />
          </a>
        }
      />

      <section className="section">
        <div className="wrap press-stack">
          <Kicker index="01">Boilerplates</Kicker>
          <h2 data-reveal="words"><Split text="Copy for articles and listings." /></h2>
          <CopyBlock label="50-word boilerplate" text={pressBoilerplate50} />
          <CopyBlock label="150-word boilerplate" text={pressBoilerplate150} />
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <Kicker index="02">Logo pack</Kicker>
          <h2 data-reveal="words"><Split text="Download the press SVGs." /></h2>
          <ul className="press-assets" data-reveal="stagger">
            {pressAssets.map((asset) => (
              <li key={asset.file}>
                <img src={`/assets/press/${asset.file}`} alt={asset.label} />
                <div>
                  <strong>{asset.label}</strong>
                  <a className="link-underline" href={`/assets/press/${asset.file}`} download>
                    Download SVG
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap company-page__grid">
          <div>
            <Kicker index="03">Founder</Kicker>
            <h2 data-reveal="words"><Split text={company.director} /></h2>
            <p className="lead" data-reveal>{founderBio}</p>
          </div>
          <div>
            <Kicker index="04">Signal and Survey</Kicker>
            <ul className="swatch-grid" data-reveal="stagger">
              {brandColours.map(([name, hex]) => (
                <li key={hex}>
                  <span className="swatch" style={{ background: hex }} />
                  <strong>{name}</strong>
                  <span className="mono">{hex}</span>
                </li>
              ))}
            </ul>
            <dl className="type-sheet" data-reveal>
              <div><dt>Display</dt><dd>Bricolage Grotesque</dd></div>
              <div><dt>Body</dt><dd>Geist</dd></div>
              <div><dt>Index</dt><dd>Geist Mono</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <ContactBand title="Need a quote, image or interview?" />
    </>
  )
}
