export const company = {
  tradingName: 'Solucon',
  legalName: 'SOLUCONZA (Pty) Ltd',
  registrationNumber: '2026/005774/07',
  enterpriseNumber: 'K2026005774',
  incorporatedOn: '19 December 2026',
  incorporatedOnIso: '2026-12-19',
  director: 'Remoratile Tjia',
  directorRole: 'Sole Director',
  incomeTaxRef: '9985568196',
  email: 'soluconza@gmail.com',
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
