import { company } from './company'

/**
 * Official destinations for https://solucon.co.za/links
 *
 * Only URLs already published in this repository are filled in.
 * Leave a `url` as an empty string to keep that destination off the page.
 * Paste the confirmed public URL into the matching empty field to publish it.
 */
export const linksPageSocial = {
  instagram: {
    label: 'Instagram',
    // Source: src/app/Layout.tsx footer; index.html Organization sameAs
    url: 'https://www.instagram.com/soluconza/',
  },
  x: {
    label: 'X',
    // Source: src/app/Layout.tsx footer; index.html Organization sameAs
    url: 'https://x.com/soluconza',
  },
  facebook: {
    label: 'Facebook',
    // MISSING: no Facebook URL is published in this repository.
    // Paste the official Facebook page URL here when it is confirmed.
    url: '',
  },
  googleBusiness: {
    label: 'Google Business Profile',
    // MISSING: no Google Business Profile URL is published in this repository.
    // The footer Google Maps address search is not a Business Profile URL.
    // Paste the official Google Business Profile URL here when it is confirmed.
    url: '',
  },
} as const

export type LinksPageItem = {
  id: string
  label: string
  href: string
  detail?: string
  external?: boolean
  icon?: 'instagram' | 'x' | 'facebook' | 'google' | 'linkedin'
}

const primaryLinks: LinksPageItem[] = [
  { id: 'website', label: 'Website', href: 'https://solucon.co.za', detail: 'solucon.co.za', external: true },
  { id: 'quote', label: 'Request a quote', href: '/contact', detail: 'Project brief' },
  {
    id: 'whatsapp',
    label: 'WhatsApp Business',
    href: company.whatsappUrl,
    detail: company.phoneInternational,
    external: true,
  },
  { id: 'email', label: 'Email', href: `mailto:${company.email}`, detail: company.email },
]

const socialLinks: LinksPageItem[] = (
  [
    { id: 'instagram', ...linksPageSocial.instagram, icon: 'instagram' as const },
    { id: 'x', ...linksPageSocial.x, icon: 'x' as const },
    { id: 'facebook', ...linksPageSocial.facebook, icon: 'facebook' as const },
    { id: 'google-business', ...linksPageSocial.googleBusiness, icon: 'google' as const },
  ] as const
)
  .filter((item) => item.url.trim().length > 0)
  .map((item) => ({
    id: item.id,
    label: item.label,
    href: item.url,
    external: true,
    icon: item.icon,
  }))

export const linksPageItems: LinksPageItem[] = [...primaryLinks, ...socialLinks]
