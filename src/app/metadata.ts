import { useEffect } from 'react'

const origin = 'https://solucon.co.za'
const ogImage = `${origin}/assets/og-solucon.png`
const pages: Record<string, [string, string]> = {
  '/': ['Solucon | Websites, software and agency partners', 'South African digital studio for websites, software and learning platforms. Direct client work in South Africa, and white-label overflow for UK and US agencies.'],
  '/services': ['Services & pricing | Solucon', 'Paid Discovery R1,500, Digital Foundation R2,200, Essential from R5,500, Business R10,500 and Premium from R19,500, plus monthly and annual care plans.'],
  '/work': ['Work | Solucon', 'Case studies for Bokamoso Geomatics and Taxila Secondary School, with challenge, architecture, deliverable and verified outcome notes.'],
  '/partners': ['Agency partners | Solucon', 'White-label React, TypeScript, Firebase, Framer and EdTech overflow for US, UK and South African agencies. Partner rate card and published SAST weekday response targets.'],
  '/about': ['About & team | Solucon', 'Meet Remoratile Tjia and the Solucon team. A South African technology studio serving South Africa, the United Kingdom and the United States.'],
  '/press': ['Press kit | Solucon', 'Official Solucon boilerplates, logo pack, founder biography and Signal and Survey colour sheet. Press enquiries: press@solucon.co.za.'],
  '/contact': ['Discuss your project | Solucon', 'Contact Solucon at info@solucon.co.za or 064 534 8215 / WhatsApp Business in Modimolle, South Africa. Send a project or agency partner brief.'],
  '/company': ['Company information | Solucon', 'SOLUCONZA (Pty) Ltd, trading as Solucon. CIPC registration 2026/005774/07, registered address in Modimolle, phone and WhatsApp Business 064 534 8215, and role emails at solucon.co.za.'],
  '/privacy': ['Privacy policy | Solucon', 'POPIA privacy policy for SOLUCONZA (Pty) Ltd. Information Officer: info@solucon.co.za. UK GDPR and US DPA terms available on request.'],
  '/terms': ['Terms | Solucon', 'Website and engagement terms for SOLUCONZA (Pty) Ltd, trading as Solucon, under South African law.'],
  '/links': ['Solucon | Websites, software & connected systems', 'Official Solucon links: website, quote requests, WhatsApp Business, email, Instagram, X, LinkedIn and Google Business Profile. Websites, software and connected systems. Built to solve.'],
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
    meta('property', 'og:image', ogImage)
    meta('name', 'twitter:card', 'summary_large_image')
    meta('name', 'twitter:image', ogImage)
    meta('name', 'twitter:title', title)
    meta('name', 'twitter:description', description)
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
