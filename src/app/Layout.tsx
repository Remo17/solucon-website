import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { ArrowIcon, Logo, SocialIcon } from './components'
import { company } from './company'
import { useSiteMotion } from './motion'
import { usePageMetadata } from './metadata'

const navigation = [
  ['Services', '/services'],
  ['Work', '/work'],
  ['Partners', '/partners'],
  ['About', '/about'],
  ['Press', '/press'],
]

const footerExplore = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Work', '/work'],
  ['Partners', '/partners'],
  ['About', '/about'],
  ['Press', '/press'],
  ['Contact', '/contact'],
] as const

const footerLegal = [
  ['Company', '/company'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
] as const

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef<HTMLButtonElement>(null)
  const previousPath = useRef(location.pathname)

  usePageMetadata(location.pathname)

  useEffect(() => {
    setMenuOpen(false)
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    } else window.scrollTo(0, 0)
    if (previousPath.current !== location.pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      previousPath.current = location.pathname
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const resize = () => window.innerWidth > 1100 && setMenuOpen(false)
    document.addEventListener('keydown', close)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('keydown', close)
      window.removeEventListener('resize', resize)
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  useSiteMotion(location.pathname)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="wrap header-inner">
          <Logo inverse />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, path], i) => (
              <NavLink key={path} to={path}>
                <span className="nav-index" aria-hidden="true">0{i + 1}</span>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="button button--signal header-cta" to="/contact">
            Start a project <ArrowIcon />
          </Link>
          <button
            ref={menuButton}
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="menu-button__text" aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className={`menu-icon ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><span /><span /></span>
          </button>
        </div>
        <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} inert={!menuOpen}>
          <nav aria-label="Mobile navigation" className="wrap">
            {[...navigation, ['Contact', '/contact'], ['Company', '/company'], ['Privacy', '/privacy'], ['Terms', '/terms']].map(([label, path], i) => (
              <NavLink key={path} to={path} style={{ '--ci': i } as React.CSSProperties}>
                <span className="nav-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="wrap mobile-menu__foot">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.phoneTel}`}>Phone {company.phoneLocal}</a>
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp Business {company.phoneLocal}</a>
            <span>{company.marketingLocation}</span>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} key={location.pathname} className="page-transition">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-lead">
            <p className="kicker kicker--light"><span>Get in touch</span></p>
            <a className="footer-email" href={`mailto:${company.email}`}>
              {company.email} <ArrowIcon direction="up-right" />
            </a>
            <div className="footer-channels">
              <a href={`tel:${company.phoneTel}`}>
                <span>Phone</span>
                {company.phoneLocal}
              </a>
              <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp Business</span>
                {company.phoneLocal}
              </a>
            </div>
          </div>
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo inverse />
              <p>Software, websites, domains, hosting and business email for organisations in South Africa, the UK and the US.</p>
            </div>
            <div className="footer-col">
              <span>Navigate</span>
              {footerExplore.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            </div>
            <div className="footer-col">
              <span>Studio</span>
              <a href="https://www.google.com/maps?q=178+Kerk+Street+Modimolle" target="_blank" rel="noreferrer">
                {company.address.street}<br />{company.address.city}, {company.address.province}
              </a>
              <a href={`tel:${company.phoneTel}`}>Phone {company.phoneLocal}</a>
              <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp Business {company.phoneLocal}</a>
              {footerLegal.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            </div>
            <div className="footer-col">
              <span>Elsewhere</span>
              <a className="footer-social" href="https://www.instagram.com/soluconza/" target="_blank" rel="noopener noreferrer" aria-label="Solucon on Instagram">
                <SocialIcon name="instagram" /> Instagram
              </a>
              <a className="footer-social" href="https://x.com/soluconza" target="_blank" rel="noopener noreferrer" aria-label="Solucon on X">
                <SocialIcon name="x" /> X
              </a>
              <a className="footer-social" href="https://www.linkedin.com/company/145326790/" target="_blank" rel="noopener noreferrer" aria-label="Solucon on LinkedIn">
                <SocialIcon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {company.legalName}</span>
            <span>Reg. No. {company.registrationNumber}</span>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/company">Company information</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
