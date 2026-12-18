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
    need: 'We still send business email from personal Gmail addresses.',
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
    role: [
      'Built role-based dashboards for learners, teachers and administrators, with secure accounts and email verification.',
      'Gave teachers tools to upload homework, study materials, marks and announcements, and to track attendance and performance.',
      'Added an AI Tutor that answers learner questions and reads attached files, using each teacher’s own knowledge base.',
      'Trained a risk-prediction model that flags learners who may need extra support, from their marks and attendance.',
    ],
    scope: ['Learner', 'Teacher', 'Administrator', 'AI Tutor', 'Risk reports', 'Year-end promotion'],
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
    priceNote: 'once-off',
    bestFor: 'Getting started',
    need: 'We need a clean, focused one-page website to get online properly.',
    lead: 'One scrolling page',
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
    price: 'from R19,500',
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
  description: string
}

export const carePlans: CarePlan[] = [
  {
    number: '01',
    name: 'Care Basic',
    price: 'R599',
    cadence: '/ month',
    description:
      'Routine updates, scheduled backups, basic uptime monitoring and a monthly maintenance check.',
  },
  {
    number: '02',
    name: 'Care Plus',
    price: 'R999',
    cadence: '/ month',
    description:
      'Everything in Basic, plus up to 1 hour of minor content changes, a 48-business-hour response target and a monthly report.',
  },
  {
    number: '03',
    name: 'Care Pro',
    price: 'R1,799',
    cadence: '/ month',
    description:
      'Everything in Plus, plus up to 3 hours of minor changes, priority support and a monthly performance report.',
  },
]

export const carePlansNote =
  'Unused hours do not roll over. A minor change is a text, image or small layout edit on an existing page. New pages and features are quoted separately. Response targets are not resolution guarantees. Hosting and third-party licences are excluded. Plans cover websites built by Solucon.'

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
    linkedin: 'https://www.linkedin.com/search/results/people/?keywords=Mothibi%20Malebana',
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
