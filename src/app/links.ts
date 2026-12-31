import { company } from './company'

/**
 * Official destinations for https://solucon.co.za/links
 *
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
  linkedin: {
    label: 'LinkedIn',
    // Source: src/app/Layout.tsx footer; index.html Organization sameAs
    url: 'https://www.linkedin.com/company/145326790/',
  },
  facebook: {
    label: 'Facebook',
    // MISSING: Facebook URL is still unknown.
    // Paste the official Facebook page URL here when it is confirmed.
    url: '',
  },
  googleBusiness: {
    label: 'Find us on Google',
    // Verified Google Business Profile URL. Use this exact listing URL, not a /review variant.
    url: 'https://g.page/r/CexnivB8RHFGECA/',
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
    { id: 'linkedin', ...linksPageSocial.linkedin, icon: 'linkedin' as const },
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
