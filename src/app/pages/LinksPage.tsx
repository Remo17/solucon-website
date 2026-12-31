import { Link } from 'react-router'
import { ArrowIcon, SocialIcon } from '../components'
import { company } from '../company'
import { linksPageItems, type LinksPageItem } from '../links'
import { usePageMetadata } from '../metadata'

function LinkRow({ item }: { item: LinksPageItem }) {
  const content = (
    <>
      <span className="links-page__label">
        {item.icon && <SocialIcon name={item.icon} />}
        <span>
          <strong>{item.label}</strong>
          {item.detail && <em>{item.detail}</em>}
        </span>
      </span>
      <ArrowIcon direction={item.external || item.href.startsWith('mailto:') ? 'up-right' : 'right'} />
    </>
  )

  const ariaLabel = item.detail ? `${item.label}, ${item.detail}` : item.label

  if (item.href.startsWith('/')) {
    return (
      <Link className="links-page__link" to={item.href} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <a
      className="links-page__link"
      href={item.href}
      aria-label={item.external ? `${ariaLabel} (opens in a new tab)` : ariaLabel}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}

export default function LinksPage() {
  usePageMetadata('/links')

  return (
    <div className="links-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" className="links-page__main" tabIndex={-1}>
        <header className="links-page__brand">
          <img
            className="links-page__mark"
            src="/assets/email/solucon-avatar-400.png"
            alt=""
            width={88}
            height={88}
          />
          <p className="links-page__kicker">SOLUCONZA (Pty) Ltd t/a Solucon</p>
          <h1>Solucon</h1>
          <p className="links-page__tagline">Websites, software & connected systems. Built to solve.</p>
        </header>

        <nav className="links-page__nav" aria-label="Solucon links">
          <ul>
            {linksPageItems.map((item) => (
              <li key={item.id}>
                <LinkRow item={item} />
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="links-page__footer">
        <p>
          {company.legalName} t/a {company.tradingName} | Reg. {company.registrationNumber}
        </p>
      </footer>
    </div>
  )
}
