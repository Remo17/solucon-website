export const services = [
  {
    number: '01',
    slug: 'software',
    need: 'Our team runs on spreadsheets and disconnected tools.',
    title: 'Custom software solutions',
    short: 'Software built around how your organisation actually works.',
    description:
      'For organisations that have outgrown spreadsheets, paper and off-the-shelf tools. We map the workflow, then design and build the system around it: dashboards, admin portals, reporting and integrations with the tools you already use.',
    tags: ['Business systems', 'Dashboards', 'Integrations'],
    deliverables: ['Workflow mapping', 'Admin portals and dashboards', 'Data and reporting', 'Systems integration'],
  },
  {
    number: '02',
    slug: 'websites',
    need: 'Our website no longer reflects who we are.',
    title: 'Websites & web applications',
    short: 'Company websites and web apps that are clear, fast and easy to manage.',
    description:
      'For businesses that need a credible online presence or a tool customers can use. We plan the structure, design the interface and build a responsive site or web application, with content and handover agreed up front.',
    tags: ['Company websites', 'Web apps', 'Framer'],
    deliverables: ['Site structure and content', 'UX and interface design', 'Development', 'Launch and handover'],
  },
  {
    number: '03',
    slug: 'domains',
    need: 'We don’t know who controls our domain, hosting or security certificate.',
    title: 'Domains, hosting & security',
    short: 'Your domain, hosting and HTTPS set up properly and kept under your control.',
    description:
      'For organisations whose domain, hosting and certificates are scattered across old accounts. We register or transfer your domain, configure DNS, set up hosting and TLS so every page loads over HTTPS, and make sure the accounts are in your name.',
    tags: ['Domains', 'DNS', 'TLS / HTTPS'],
    deliverables: ['Domain registration and transfer', 'DNS configuration', 'Hosting and deployment', 'TLS certificates and HTTPS'],
  },
  {
    number: '04',
    slug: 'email',
    need: 'We still send business email from personal webmail addresses.',
    title: 'Business email & Google Workspace',
    short: 'Professional email on your own domain, with shared tools for your team.',
    description:
      'For teams that need email addresses on their own domain. We set up Google Workspace or another provider, create mailboxes and shared addresses, configure the records that keep mail out of spam, and move existing email across.',
    tags: ['Custom email', 'Google Workspace', 'Migration'],
    deliverables: ['Custom domain email', 'Google Workspace setup', 'SPF, DKIM and DMARC records', 'Mailbox migration and user setup'],
  },
  {
    number: '05',
    slug: 'apis',
    need: 'Our applications need to share data reliably.',
    title: 'Mobile & API architecture',
    short: 'Stable foundations for connected products and services.',
    description:
      'For products that need to exchange data between applications. We scope API interfaces, authentication and integration layers around your use case, with documentation and deployment requirements defined before development.',
    tags: ['APIs', 'Authentication', 'Mobile'],
    deliverables: ['API design', 'Authentication', 'Integration layers', 'Monitoring and support'],
  },
  {
    number: '06',
    slug: 'education',
    need: 'Our learners and teachers need one place to work.',
    title: 'Education technology',
    short: 'Learning platforms built for real schools and institutions.',
    description:
      'For schools that want teaching and administration online. We build learning platforms with dashboards for learners, teachers and administrators, covering homework, materials, marks, attendance and announcements.',
    tags: ['EdTech', 'Learning platforms', 'Schools'],
    deliverables: ['Learning platforms', 'Teacher and admin tools', 'Assessment and marks', 'Attendance and reporting'],
  },
]

type Project = {
  number: string
  title: string
  client: string
  category: string
  platform: string
  year: string
  url?: string
  gallery?: { src: string; label: string }[]
  domain: string
  image: string
  logo: string
  summary: string
  challenge: string
  architecture: string
  deliverable: string
  outcome: string
  metricsPending: boolean
  role: string[]
  scope: string[]
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Bokamoso Geomatics',
    client: 'Bokamoso Geomatics · Rustenburg, North West',
    category: 'Company website',
    platform: 'Framer',
    year: '2026',
    url: 'https://bokamosogeomatics.co.za/',
    domain: 'bokamosogeomatics.co.za',
    image: '/work/bokamoso-geomatics.jpg',
    logo: '/partners/bokamoso-geomatics.png',
    summary:
      'A geomatics and land surveying practice led by Kereng Senna, a registered Professional Land Surveyor, serving municipal, public and private clients. The site presents five survey disciplines and a record of projects across the North West.',
    challenge:
      'The practice needed a public website that explained five survey disciplines clearly and showed a record of completed work to municipal, public and private clients.',
    architecture:
      'A Framer company site structured around discipline first, then project evidence, with dedicated pages for services, projects, expertise and contact.',
    deliverable:
      'A live multi-page website at bokamosogeomatics.co.za covering Home, About, Services, Projects, Expertise and Contact, with quote and consultation requests.',
    outcome:
      'The site is live and publicly reachable. Traffic, enquiry volume and conversion metrics have not been independently verified, so no performance figures are published here.',
    metricsPending: true,
    role: [
      'Structured the site around how clients look for a surveyor: discipline first, then evidence of past work.',
      'Designed and built the full site in Framer, with dedicated pages for each service and each project.',
      'Wrote the information architecture for cadastral, engineering, topographic, GIS and town-planning services.',
      'Set up quote and consultation requests, search metadata and analytics.',
    ],
    scope: ['Home', 'About', 'Services', 'Projects', 'Expertise', 'Contact'],
  },
  {
    number: '02',
    title: 'Taxila Learning Hub',
    client: 'Taxila Secondary School · Polokwane, Limpopo',
    category: 'Learning platform',
    platform: 'Node.js · Express · SQL Server · Python',
    year: '2026',
    domain: 'Taxila Learning Hub',
    image: '/work/taxila-learning-hub-login.jpg',
    gallery: [{ src: '/work/taxila-learning-hub-ai-tutor.jpg', label: 'AI Tutor · learner view' }],
    logo: '/partners/taxila-secondary.png',
    summary:
      'A learning platform built for Taxila Secondary School to move teaching and school administration online. Learners, teachers and administrators each get their own dashboard, with homework, study materials, marks, attendance and announcements in one place.',
    challenge:
      'The school needed one place for learners, teachers and administrators to handle homework, materials, marks, attendance and announcements without relying on scattered files.',
    architecture:
      'A role-based web application on Node.js, Express, SQL Server and Python, with separate dashboards, secure accounts, email verification and an AI Tutor tied to each teacher knowledge base.',
    deliverable:
      'Learner, teacher and administrator modules covering homework, study materials, marks, attendance, announcements, an AI Tutor, risk reports and year-end promotion.',
    outcome:
      'The platform was built for the school workflow described above. Learner outcome, adoption and time-saved metrics have not been independently verified, so none are claimed.',
    metricsPending: true,
    role: [
      'Built role-based dashboards for learners, teachers and administrators, with secure accounts and email verification.',
      'Gave teachers tools to upload homework, study materials, marks and announcements, and to track attendance and performance.',
      'Added an AI Tutor that answers learner questions and reads attached files, using each teacher’s own knowledge base.',
      'Trained a risk-prediction model that flags learners who may need extra support, from their marks and attendance.',
    ],
    scope: ['Learner', 'Teacher', 'Administrator', 'AI Tutor', 'Risk reports', 'Year-end promotion'],
  },
]

export type StarterOffer = {
  slug: string
  name: string
  price: string
  priceNote: string
  summary: string
  includes: string[]
  excludes?: string[]
  notes?: string[]
}

export const starterOffers: StarterOffer[] = [
  {
    slug: 'discovery',
    name: 'Paid Discovery',
    price: 'R1,500',
    priceNote: 'credited if approved in 14 days',
    summary:
      'A paid working session that maps the problem, constraints, access and a recommended first build. If you approve a Solucon proposal within 14 days, the R1,500 is credited against that engagement.',
    includes: [
      'Workflow and stakeholder mapping',
      'Scope, risks and access requirements',
      'Recommended package or custom quote',
      'Written next-step note',
    ],
  },
  {
    slug: 'foundation',
    name: 'Digital Foundation',
    price: 'R2,200',
    priceNote: 'once-off setup',
    summary:
      'A capped once-off setup for a professional presence: 1 domain configuration, 1 business email account setup, and 1 Google Business Profile setup, with 1 consolidated revision round. Delivery is capped at 4 internal hours.',
    includes: [
      '1 domain configuration',
      '1 business email account setup',
      '1 Google Business Profile setup',
      '1 consolidated revision round, capped at 4 internal delivery hours',
    ],
    excludes: [
      'Third-party domain renewals',
      'Email and hosting subscriptions',
      'Paid software',
      'Copywriting',
      'Website builds',
      'Mailbox or DNS migrations',
      'Historical data recovery',
    ],
    notes: [
      'Work beyond this scope requires a written change order.',
      'The client pays third-party subscriptions directly.',
      'Google controls Google Business Profile verification, so verification timing is not guaranteed. External verification delays pause the delivery clock.',
    ],
  },
]

export type WebsitePackage = {
  number: string
  slug: string
  name: string
  price: string
  priceNote: string
  recommended?: boolean
  bestFor: string
  need: string
  lead: string
  delivery: string
  includes: string[]
}

export const packages: WebsitePackage[] = [
  {
    number: '01',
    slug: 'essential',
    name: 'Essential',
    price: 'R5,500',
    priceNote: 'floor price',
    bestFor: 'Getting started',
    need: 'We need a clean, focused one-page website to get online properly.',
    lead: 'One scrolling page. R5,500 is the floor for this package.',
    delivery: 'about 1 to 2 weeks',
    includes: [
      'Hero, about, services and contact sections',
      'Mobile and desktop responsive',
      'WhatsApp button or contact form',
      'Basic on-page SEO',
      'Domain connection and launch',
      '2 revision rounds',
      '7 days post-launch support',
      'Business email available as an add-on (R1,500)',
    ],
  },
  {
    number: '02',
    slug: 'business',
    name: 'Business',
    price: 'R10,500',
    priceNote: 'once-off',
    recommended: true,
    bestFor: 'A complete website',
    need: 'We need a multi-page business website with SEO, analytics and business email setup.',
    lead: 'Everything in Essential, plus:',
    delivery: 'about 2 to 4 weeks',
    includes: [
      'Up to 5 custom pages',
      'Technical SEO, sitemap and Search Console',
      'Google Analytics setup, subject to consent',
      'Google Business Profile guidance',
      'Business email configuration',
      '3 revision rounds',
      '14 days post-launch support',
    ],
  },
  {
    number: '03',
    slug: 'premium',
    name: 'Premium',
    price: 'R19,500+',
    priceNote: 'starting price',
    bestFor: 'Advanced corporate site',
    need: 'We need an editable corporate site with custom enquiry workflows and tuning.',
    lead: 'Everything in Business, plus:',
    delivery: 'about 4 to 8 weeks',
    includes: [
      'Up to 8 custom pages',
      'Advanced design and interactions',
      'CMS integration for editable content',
      'Custom forms and enquiry workflows',
      'Advanced SEO and performance tuning',
      'Analytics and conversion tracking',
      '4 revision rounds',
      '30 days support and handover session',
    ],
  },
]

export type CarePlan = {
  number: string
  name: string
  price: string
  cadence: string
  annualPrice: string
  description: string
}

export const carePlans: CarePlan[] = [
  {
    number: '01',
    name: 'Care Basic',
    price: 'R599',
    cadence: '/ month',
    annualPrice: 'R5,990 / year',
    description:
      'Routine updates, scheduled backups, basic uptime monitoring and a monthly maintenance check.',
  },
  {
    number: '02',
    name: 'Care Plus',
    price: 'R999',
    cadence: '/ month',
    annualPrice: 'R9,990 / year',
    description:
      'Everything in Basic, plus up to 1 hour of minor content changes, a 48-business-hour response target and a monthly report.',
  },
  {
    number: '03',
    name: 'Care Pro',
    price: 'R1,799',
    cadence: '/ month',
    annualPrice: 'R17,990 / year',
    description:
      'Everything in Plus, plus up to 3 hours of minor changes, priority support and a monthly performance report.',
  },
]

export const carePlansNote =
  'Unused hours do not roll over. A minor change is a text, image or small layout edit on an existing page. New pages and features are quoted separately. Response targets are not resolution guarantees. Hosting and third-party licences are excluded. Plans cover websites built by Solucon. An Annual Care Plan bills 10 months for 12 months of cover.'

export const engagementTerms = [
  'A 50% deposit is due after Design starts. The remaining 50% is due before handover.',
  'If a project is cancelled, Solucon calculates the value of work performed up to the effective cancellation date plus any reasonable, documented, non-recoverable third-party commitments incurred. Payments received are reconciled against those amounts and any refundable balance is handled in accordance with the applicable agreement and South African consumer-protection legislation. Nothing in these terms limits non-excludable statutory consumer rights.',
  'The 5-business-day review window applies after written readiness notice against the objective acceptance criteria in the applicable SOW. Deemed acceptance applies only to objectively testable scope items where the client does not respond after that notice. Deemed acceptance never waives latent defects, fraud or intentional misconduct, express warranty rights, or statutory consumer rights.',
  'Upon full payment under the applicable SOW, Solucon assigns copyright in the specifically identified bespoke deliverables created exclusively for the client, executed in writing under the agreement. Solucon retains all pre-existing tools, methodologies, generic components, frameworks, and reusable libraries, and grants the client a perpetual, worldwide, royalty-free licence to use, maintain, and modify any retained material incorporated into the deliverable. Third-party and open-source components remain under their own licences. Client content, brand assets and confidential materials stay with the client.',
  'General aggregate liability is capped at fees paid or payable under the affected SOW and excludes indirect or consequential loss to the extent legally permissible. This does not exclude fraud, intentional misconduct, gross negligence, or liability that cannot lawfully be limited.',
  'Domain, hosting and third-party subscriptions are paid directly to providers.',
  'SOLUCONZA (Pty) Ltd is not currently VAT-registered; quotes and invoices do not charge VAT.',
]

export const customSystems: { id?: string; title: string; description: string }[] = [
  {
    title: 'Custom dashboards',
    description: 'Admin and client systems with login, roles, data management and reporting.',
  },
  {
    id: 'apis',
    title: 'Integrations',
    description: 'POS, accounting, stock and APIs connected so information flows without re-typing.',
  },
  {
    title: 'Web applications',
    description: 'Purpose-built web applications and databases for internal or customer-facing work.',
  },
  {
    id: 'education',
    title: 'Learning projects',
    description: 'Digital learning tools and resources for educators, schools and training providers.',
  },
]

export type TeamMember = {
  name: string
  role: string
  note?: string
  image?: string
  linkedin?: string
}

export const team: TeamMember[] = [
  {
    name: 'Remoratile Tjia',
    role: 'Founder · Design & engineering',
    note: 'Leads each project from discovery to handover.',
    image: '/team/remoratile-tjia.jpg',
    linkedin: 'https://www.linkedin.com/in/remoratile-tjia-412772205/',
  },
  {
    name: 'Mothibi Malebana',
    role: 'Technical Engineer',
    note: '14× IBM certified.',
    linkedin: 'https://www.linkedin.com/in/mothibi-malebana',
  },
  {
    name: 'Bontle Tjia',
    role: 'Marketing Manager',
    image: '/team/bontle-tjia.jpg',
  },
]

export const principles = [
  ['Clarity over clutter', 'Simple interfaces, intentional workflows and no unnecessary complexity.'],
  ['Built to keep working', 'Performance, security and reliability are considered from day one.'],
  ['A partner, not a vendor', 'We work closely with your team and communicate without the technical fog.'],
]

export const partnerCapabilities = [
  ['React and TypeScript', 'Product interfaces, dashboards and typed front ends for overflow delivery.'],
  ['Firebase', 'Auth, data and hosting setups for lean product teams that need a working backend quickly.'],
  ['Framer', 'Marketing sites and campaign pages that agencies can white-label under their own client relationship.'],
  ['EdTech overflow', 'Learning platforms, teacher tools and school administration modules when education work spikes.'],
]

export const partnerWorkflow = [
  ['Mutual NDA', 'A mutual NDA is signed before any client brief, files or credentials are shared.'],
  ['Published response targets', 'Active contracted agency engagements use published SAST weekday coverage and tiered P1 to P4 initial response targets.'],
  ['Async delivery', 'Work moves through Git, Figma and Linear, with written updates instead of standing meetings.'],
  ['Time-zone overlap', 'The studio works in SAST (UTC+2), which overlaps UK mornings and US East Coast mornings.'],
]

export const partnerCoverageHours =
  'Monday to Friday, 09:00 to 16:00 SAST (UTC+2), excluding South African public holidays.'

export const partnerSlaIntro =
  'These initial response and triage targets apply only to active contracted agency engagements, and only during the published coverage hours. They are not guaranteed resolution times. Weekend, public-holiday and out-of-hours coverage is available only where separately agreed in writing.'

export const partnerSlaTiers = [
  ['P1 Critical', 'Production outage or security incident', 'Initial response within 4 business hours'],
  ['P2 High', 'Blocked active sprint or major defect', 'Initial response within 1 business day'],
  ['P3 / P4 Standard', 'Feature requests, routine feedback and general enquiries', 'Initial response within 2 business days'],
] as const

export const partnerRates = [
  {
    name: 'Day rate',
    zar: 'R4,200 to R5,000',
    usd: '$235 to $280',
    gbp: '£185 to £220',
    note: 'Benchmark day rate for planned partner capacity. Sprint and monthly block rates stay aligned with this effective hourly range.',
  },
  {
    name: '1-week sprint',
    zar: 'R18,000',
    usd: '~$1,005',
    gbp: '~£790',
    note: 'Maximum 32-hour delivery block. Full 5-day / 40-hour capacity is R21,000 to R25,000 (~$1,175 to $1,400 / ~£925 to £1,100).',
  },
  {
    name: '20-hour monthly partner block',
    zar: 'R11,000 to R12,500/mo',
    usd: '~$615 to $700',
    gbp: '~£480 to £550',
    note: 'Reserved monthly capacity for recurring overflow. Unused hours, rollover and overage are governed by the SOW. This is reserved capacity, not unlimited availability.',
  },
]

export const partnerRateNote =
  "Published USD and GBP figures are indicative commercial benchmarks. Quotes are issued in the agreed billing currency, valid for 7 calendar days, and exclude bank or intermediary transfer deductions, which are for the payer's account."

export const pressBoilerplate50 =
  'Solucon is the trading name of SOLUCONZA (Pty) Ltd, a technology studio registered in South Africa and based in Modimolle, Limpopo. Solucon designs and builds websites, software and learning platforms, and configures domains, hosting and business email for client organisations across South Africa, the United Kingdom and the United States.'

export const pressBoilerplate150 =
  'Solucon is the trading name of SOLUCONZA (Pty) Ltd, registration number 2026/005774/07. The studio is based at 178 Kerk Street, Modimolle, Limpopo, South Africa, and works with organisations in South Africa, the United Kingdom and the United States. Solucon designs and builds company websites, web applications, custom software and learning platforms, and sets up the domains, hosting, HTTPS and business email those systems depend on. Delivery starts with a paid discovery session so scope, access and handover are agreed before build work begins. Agencies in the UK, US and South Africa can engage Solucon as a white-label partner for React, TypeScript, Firebase, Framer and education-technology overflow. Remoratile Tjia is the founder and sole director. Press enquiries go to press@solucon.co.za. General enquiries go to info@solucon.co.za or +27 64 534 8215. The official website is solucon.co.za. Media can request the official logo pack, colour sheet and founder biography from the press page.'

export const founderBio =
  'Remoratile Tjia is the founder and sole director of SOLUCONZA (Pty) Ltd, trading as Solucon. He leads design and engineering from discovery through handover, working with businesses, schools and agency partners from the studio in Modimolle, Limpopo. His public work includes the Bokamoso Geomatics company website and the Taxila Learning Hub built for Taxila Secondary School.'

export const pressAssets = [
  { file: 'solucon-horizontal-dark.svg', label: 'Horizontal lockup, dark' },
  { file: 'solucon-horizontal-light.svg', label: 'Horizontal lockup, light' },
  { file: 'solucon-stacked-dark.svg', label: 'Stacked lockup, dark' },
  { file: 'solucon-mono-black.svg', label: 'Mono black' },
  { file: 'solucon-mono-white.svg', label: 'Mono white' },
  { file: 'solucon-mark-square.svg', label: 'Square mark' },
] as const

export const brandColours = [
  ['Ink', '#111210'],
  ['Ink 2', '#1b1c19'],
  ['Paper', '#f3f1e8'],
  ['Paper 2', '#e9e6da'],
  ['White', '#fbfaf5'],
  ['Muted', '#5e5f58'],
  ['Signal', '#d7ff45'],
  ['Signal ink', '#3c4f00'],
  ['Violet', '#5b5cf0'],
  ['Violet text', '#4344c4'],
] as const
