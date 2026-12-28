export const company = {
  tradingName: 'Solucon',
  legalName: 'SOLUCONZA (Pty) Ltd',
  registrationNumber: '2026/005774/07',
  enterpriseNumber: 'K2026005774',
  incorporatedOn: '19 December 2026',
  incorporatedOnIso: '2026-12-19',
  director: 'Remoratile Tjia',
  directorRole: 'Sole Director',
  email: 'info@solucon.co.za',
  partnersEmail: 'partners@solucon.co.za',
  pressEmail: 'press@solucon.co.za',
  accountsEmail: 'accounts@solucon.co.za',
  supportEmail: 'support@solucon.co.za',
  marketingEmail: 'marketing@solucon.co.za',
  phoneLocal: '064 534 8215',
  phoneInternational: '+27 64 534 8215',
  phoneTel: '+27645348215',
  whatsappUrl: 'https://wa.me/27645348215',
  marketingLocation: 'Modimolle, Limpopo, South Africa',
  markets: 'South Africa, the United Kingdom and the United States',
  vatNote: 'SOLUCONZA (Pty) Ltd is not currently VAT-registered; quotes and invoices do not charge VAT',
  address: {
    street: '178 Kerk Street',
    city: 'Modimolle',
    province: 'Limpopo',
    postalCode: '0510',
    country: 'South Africa',
  },
} as const

export const registeredAddressLines = [
  company.address.street,
  `${company.address.city}, ${company.address.province}, ${company.address.postalCode}`,
  company.address.country,
] as const

export const registeredAddress = registeredAddressLines.join(', ')

export const roleEmails = [
  { label: 'General enquiries', email: company.email },
  { label: 'Agency partners', email: company.partnersEmail },
  { label: 'Press', email: company.pressEmail },
  { label: 'Technical and support', email: company.supportEmail },
  { label: 'Marketing', email: company.marketingEmail },
  { label: 'Accounts and billing', email: company.accountsEmail },
] as const

export const whatsappPrefill = (message: string) =>
  `${company.whatsappUrl}?text=${encodeURIComponent(message)}`
