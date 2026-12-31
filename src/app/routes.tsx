import { createBrowserRouter } from 'react-router'
import Layout from './Layout'
import AboutPage from './pages/AboutPage'
import CompanyPage from './pages/CompanyPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LinksPage from './pages/LinksPage'
import NotFoundPage from './pages/NotFoundPage'
import PartnersPage from './pages/PartnersPage'
import PressPage from './pages/PressPage'
import PrivacyPage from './pages/PrivacyPage'
import ServicesPage from './pages/ServicesPage'
import TermsPage from './pages/TermsPage'
import WorkPage from './pages/WorkPage'

export const router = createBrowserRouter([
  { path: '/links', Component: LinksPage },
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'services', Component: ServicesPage },
      { path: 'work', Component: WorkPage },
      { path: 'partners', Component: PartnersPage },
      { path: 'about', Component: AboutPage },
      { path: 'press', Component: PressPage },
      { path: 'contact', Component: ContactPage },
      { path: 'company', Component: CompanyPage },
      { path: 'privacy', Component: PrivacyPage },
      { path: 'terms', Component: TermsPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
