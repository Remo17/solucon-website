import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { company } from './company'
import { projects } from './data'

export function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'up-right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`icon-arrow icon-arrow--${direction}`}>
      {direction === 'right' ? <path d="M4 12h16M14 6l6 6-6 6" /> : <path d="M7 17 17 7M8 7h9v9" />}
    </svg>
  )
}

export function SocialIcon({ name }: { name: 'instagram' | 'x' | 'linkedin' | 'facebook' | 'google' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon-social">
      {name === 'instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" />
        </>
      )}
      {name === 'x' && <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M13.232 10.768L20 4" />}
      {name === 'linkedin' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 1 0-4 0" />
        </>
      )}
      {name === 'facebook' && (
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      )}
      {name === 'google' && (
        <>
          <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.4" />
        </>
      )}
    </svg>
  )
}

export function PackageIcon({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon-package">
      {slug === 'essential' && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 9h18M7 13h5M7 16h8" />
        </>
      )}
      {slug === 'business' && (
        <>
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </>
      )}
      {slug !== 'essential' && slug !== 'business' && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M16 14.2a4.5 4.5 0 0 1 4.5 4.5" />
        </>
      )}
    </svg>
  )
}

export function Logo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  const file = compact
    ? inverse ? '/assets/solucon-mark-light.svg' : '/assets/solucon-mark-dark.svg'
    : inverse ? '/assets/solucon-logo-dark.svg' : '/assets/solucon-logo-light.svg'
  return (
    <Link className={`brand ${compact ? 'brand--compact' : ''}`} to="/" aria-label="Solucon home">
      <img src={file} alt="Solucon" width={132} height={44} />
    </Link>
  )
}

/** Word-split text for masked heading reveals. Visible without JavaScript. */
export function Split({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(' ').map((word, i, all) => (
        <Fragment key={i}>
          <span className="w" style={{ '--i': start + i } as CSSProperties}><span>{word}</span></span>
          {i < all.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  )
}

export function Kicker({ index, children, tone }: { index?: string; children: ReactNode; tone?: 'light' }) {
  return (
    <p className={`kicker ${tone === 'light' ? 'kicker--light' : ''}`}>
      {index && <span className="kicker__index">{index}</span>}
      <span>{children}</span>
    </p>
  )
}

export function PageHero({
  index,
  eyebrow,
  title,
  intro,
  aside,
}: {
  index: string
  eyebrow: string
  title: string
  intro: string
  aside?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Kicker index={index} tone="light">{eyebrow}</Kicker>
        <h1 className="page-hero__title" data-reveal="words"><Split text={title} /></h1>
        <div className="page-hero__base">
          <p className="lead" data-reveal>{intro}</p>
          {aside && <div className="page-hero__aside" data-reveal>{aside}</div>}
        </div>
      </div>
      <span className="page-hero__rule" data-reveal="rule" aria-hidden="true" />
    </section>
  )
}

/** Deterministic survey-style contour lines; decorative only. */
export function Contours({ rings = 9, seed = 1, className = '' }: { rings?: number; seed?: number; className?: string }) {
  const paths = Array.from({ length: rings }, (_, k) => {
    const points = Array.from({ length: 73 }, (_, j) => {
      const t = (j / 72) * Math.PI * 2
      const r = 22 + k * 15 + 7 * Math.sin(3 * t + seed + k * 0.35) + 4 * Math.cos(5 * t - seed * 1.7)
      return `${(200 + r * Math.cos(t) * 1.25).toFixed(1)},${(200 + r * Math.sin(t)).toFixed(1)}`
    })
    return `M${points.join('L')}Z`
  })
  return (
    <svg className={`contours ${className}`} viewBox="0 0 400 400" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {paths.map((d, i) => <path key={i} d={d} style={{ '--i': i } as CSSProperties} pathLength={1} />)}
    </svg>
  )
}

/** Illustrative project covers: typographic artwork, not product screenshots. */
export function ContactBand({ title = 'Have a problem worth solving?' }: { title?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band__inner">
        <Kicker index="→">Next step</Kicker>
        <h2 data-reveal="words"><Split text={title} /></h2>
        <div className="cta-band__actions" data-reveal>
          <Link className="button button--ink button--large" to="/contact">
            Start a project <ArrowIcon />
          </Link>
          <a className="link-underline" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp Business {company.phoneLocal}
          </a>
          <p>Tell us where the friction is. We’ll help define a practical scope before anything is built.</p>
        </div>
      </div>
    </section>
  )
}

export function Snapshot({ src, domain, alt, eager = false }: { src: string; domain: string; alt: string; eager?: boolean }) {
  return (
    <figure className="snapshot">
      <div className="snapshot__bar" aria-hidden="true">
        <span /><span /><span />
        <em>{domain}</em>
      </div>
      <img src={src} alt={alt} width={1440} height={900} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </figure>
  )
}

export function Partners() {
  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="wrap partners__inner">
        <p id="partners-title" className="mono">Trusted partner of</p>
        <ul>
          {projects.map((p) => (
            <li key={p.title}>
              <img src={p.logo} alt="" width={48} height={48} loading="lazy" />
              <span>{p.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
