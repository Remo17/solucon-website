import { useEffect } from 'react'

const origin = 'https://solucon.co.za'
const pages: Record<string, [string, string]> = {
  '/': ['Solucon | Websites, software & connected systems', 'South African digital design and development for businesses and educators. Explore websites, web applications and learning projects, then discuss your brief.'],
  '/services': ['Services & pricing | Solucon', 'Fixed-scope website packages from Solucon: Essential (R5,500), Business (R10,500) and Premium (from R19,500), plus monthly care plans from R599. Custom dashboards and integrations are quoted separately.'],
  '/work': ['Work | Solucon', 'Case studies for Bokamoso Geomatics and Taxila Secondary School, two live websites designed and built by Solucon.'],
  '/about': ['About & team | Solucon', 'Meet Remoratile Tjia and explore the principles behind Solucon, a South African technology company focused on useful design and practical engineering.'],
  '/contact': ['Discuss your project | Solucon', 'Contact Solucon at info@solucon.co.za or 064 534 8215 / WhatsApp Business in Modimolle, South Africa. Prepare an email brief for a website, web application or connected system.'],
  '/company': ['Company information | Solucon', 'SOLUCONZA (Pty) Ltd, trading as Solucon. CIPC registration 2026/005774/07, SARS income tax reference 9985568196, registered address in Modimolle, phone and WhatsApp Business 064 534 8215, and role emails at solucon.co.za.'],
}

export function usePageMetadata(path: string) {
  useEffect(() => {
    const page = pages[path]
    const [title, description] = page ?? ['Page not found | Solucon', 'This page could not be found. Return to Solucon to explore our services and projects.']
    document.title = title
    const meta = (attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.append(element)
      }
      element.content = content
    }
    meta('name', 'description', description)
    meta('property', 'og:title', title)
    meta('property', 'og:description', description)
    meta('property', 'og:type', 'website')
    meta('property', 'og:url', origin + path)
    // Preserve a host-configured noindex directive on private previews.
    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robots?.dataset.routeManaged || !robots) {
      meta('name', 'robots', page ? 'index, follow' : 'noindex, follow')
      document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')!.dataset.routeManaged = 'true'
    }
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = origin + path
  }, [path])
}
