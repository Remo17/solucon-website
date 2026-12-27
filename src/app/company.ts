export const company = {
  tradingName: 'Solucon',
  legalName: 'SOLUCONZA (Pty) Ltd',
  registrationNumber: '2026/005774/07',
  enterpriseNumber: 'K2026005774',
  incorporatedOn: '19 December 2026',
  incorporatedOnIso: '2026-12-19',
  director: 'Remoratile Tjia',
  directorRole: 'Sole Director',
  incomeTaxRef: '[REDACTED]',
  email: 'info@solucon.co.za',
  marketingLocation: 'Modimolle, South Africa',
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
  { label: 'General enquiries', email: 'info@solucon.co.za' },
  { label: 'Technical & support', email: 'support@solucon.co.za' },
  { label: 'Marketing & partnerships', email: 'marketing@solucon.co.za' },
  { label: 'Accounts & billing', email: 'accounts@solucon.co.za' },
] as const
