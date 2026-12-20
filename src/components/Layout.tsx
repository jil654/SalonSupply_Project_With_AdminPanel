import React, { useState } from 'react'
import {
  Menu,
  X,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react'
import { PageRoute } from '../types'
import { useCMS } from '../cmsStore'

interface LayoutProps {
  currentRoute: PageRoute
  onNavigate: (route: PageRoute) => void
  children: React.ReactNode
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Products', route: '/services' },
  { label: 'Blog', route: '/blog' },
  { label: 'Careers', route: '/careers' },
  { label: 'Clients', route: '/clients' },
  { label: 'Reviews', route: '/testimonials' },
  { label: 'FAQs', route: '/faqs' },
  { label: 'Contact', route: '/contact' },
]

export const Layout: React.FC<LayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const { data } = useCMS()
  const [mobileOpen, setMobileOpen] = useState(false)

  const go = (route: PageRoute) => {
    onNavigate(route)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="announcement">
        TRADE-ONLY SUPPLIES · BUILT FOR SALONS &amp; BARBERS
        <span>{data.contact.supportHours}</span>
      </div>

      <header className="header">
        <button
          className="icon-btn mobile-only"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <a
          className="brand"
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            go('/')
          }}
        >
          <span className="brand-mark">S</span>
          <span>
            salon<span className="brand-light">supply</span>
            <small>PROFESSIONAL TRADE</small>
          </span>
        </a>

        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.route}
              href={`#${item.route}`}
              className={currentRoute === item.route ? 'nav-active' : undefined}
              onClick={(e) => {
                e.preventDefault()
                go(item.route)
              }}
              style={
                currentRoute === item.route
                  ? { color: '#183b2e', fontWeight: 700 }
                  : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => go('/admin')}
            title="Open CMS Admin Panel"
          >
            <ShieldCheck size={16} />
            <span>Admin Panel</span>
          </button>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div
          className="footer-main"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 28,
            alignItems: 'start',
          }}
        >
          <div>
            <a
              className="brand brand-footer"
              href="#/"
              onClick={(e) => {
                e.preventDefault()
                go('/')
              }}
            >
              <span className="brand-mark">S</span>
              <span>
                salon<span className="brand-light">supply</span>
                <small>PROFESSIONAL TRADE</small>
              </span>
            </a>
            <p style={{ marginTop: 14, maxWidth: 280, lineHeight: 1.7 }}>
              {data.home.heroSubtitle}
            </p>
          </div>

          <div>
            <div className="eyebrow" style={{ color: '#c4b28e', marginBottom: 12 }}>
              COMPANY
            </div>
            <div
              className="footer-links"
              style={{ flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}
            >
              <button onClick={() => go('/')}>Home</button>
              <button onClick={() => go('/about')}>About Us</button>
              <button onClick={() => go('/services')}>Services &amp; Products</button>
              <button onClick={() => go('/blog')}>Blog &amp; Insights</button>
              <button onClick={() => go('/careers')}>Careers</button>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: '#c4b28e', marginBottom: 12 }}>
              RESOURCES
            </div>
            <div
              className="footer-links"
              style={{ flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}
            >
              <button onClick={() => go('/clients')}>Our Clients &amp; Partners</button>
              <button onClick={() => go('/testimonials')}>Testimonials &amp; Reviews</button>
              <button onClick={() => go('/faqs')}>FAQs</button>
              <button onClick={() => go('/contact')}>Contact Us</button>
              <button onClick={() => go('/legal')}>Privacy &amp; Terms</button>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: '#c4b28e', marginBottom: 12 }}>
              CONTACT
            </div>
            <div
              style={{
                display: 'grid',
                gap: 10,
                fontSize: 11,
                color: '#c9d4cb',
                lineHeight: 1.5,
              }}
            >
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Mail size={14} /> {data.contact.email}
              </span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={14} /> {data.contact.phone}
              </span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                {data.contact.address}
              </span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={14} /> {data.contact.supportHours}
              </span>
              <button
                onClick={() => go('/admin')}
                style={{
                  marginTop: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#274d3d',
                  color: '#fff',
                  border: 0,
                  padding: '8px 12px',
                  fontSize: 11,
                  width: 'fit-content',
                }}
              >
                Manage Website in Admin <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {data.contact.companyName}. All rights reserved.
          </span>
          <span>
            <button
              onClick={() => go('/legal')}
              style={{
                background: 'none',
                border: 0,
                color: '#b8c6bb',
                fontSize: 10,
                cursor: 'pointer',
              }}
            >
              Privacy Policy &amp; Terms of Service
            </button>
          </span>
        </div>
      </footer>
    </div>
  )
}
