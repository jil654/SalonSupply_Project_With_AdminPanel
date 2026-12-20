import React, { useMemo, useState } from 'react'
import {
  ArrowRight,
  Search,
  CheckCircle2,
  Star,
  ChevronDown,
  ChevronUp,
  MapPin,
  Mail,
  Phone,
  Clock,
  Briefcase,
  Building2,
  ShieldCheck,
  X,
  ExternalLink,
} from 'lucide-react'
import { useCMS, isValidEmail, isValidUrl, sanitizeText } from '../cmsStore'
import { BlogPost, JobOpening, PageRoute, Product } from '../types'

const money = (n: number) =>
  n === 0 ? 'Price on request' : `₹${n.toLocaleString('en-IN')}`

/* 1. HOME PAGE */
export const HomePage: React.FC<{ onNavigate: (r: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const { data } = useCMS()
  const { home } = data
  const featuredProducts = data.products.slice(0, 4)
  const featuredTestimonials = data.testimonials.slice(0, 3)
  const latestBlogs = data.blogs.filter((b) => b.published).slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> {home.heroEyebrow}
          </div>
          <h1>{home.heroTitle}</h1>
          <p>{home.heroSubtitle}</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => onNavigate('/services')}>
              {home.heroPrimaryCta} <ArrowRight size={17} />
            </button>
            <button className="text-btn" onClick={() => onNavigate('/contact')}>
              {home.heroSecondaryCta}
            </button>
          </div>
          <div className="hero-proof">
            <span>
              <ShieldCheck size={16} /> Dynamic CMS Powered
            </span>
            <span>
              <CheckCircle2 size={16} /> Verified Trade Catalog
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <img src={home.heroBannerUrl} alt={home.heroTitle} />
          <div className="floating-note">
            <span className="note-icon">✦</span>
            <span>
              <b>Made for professionals</b>
              <small>Manage every section from /admin</small>
            </span>
          </div>
        </div>
      </section>

      <section className="benefit-strip">
        {home.stats.map((st) => (
          <div key={st.id} style={{ padding: '10px 12px', textAlign: 'center' }}>
            <span>
              <b style={{ fontSize: 20, color: '#183b2e' }}>{st.value}</b>
              <small style={{ fontSize: 10 }}>{st.label}</small>
            </span>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{home.visionTitle.toUpperCase()}</div>
            <h2 style={{ maxWidth: 680 }}>{home.visionText}</h2>
          </div>
          <button className="under-link" onClick={() => onNavigate('/about')}>
            About our company <ArrowRight size={15} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            marginTop: 28,
          }}
        >
          {home.usps.map((usp) => (
            <div
              key={usp.id}
              style={{
                background: '#fff',
                border: '1px solid #e8e7e1',
                padding: 22,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#edf3ed',
                  color: '#183b2e',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                {usp.icon}
              </div>
              <b style={{ fontSize: 14 }}>{usp.title}</b>
              <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.7 }}>
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section shop-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">KEY OFFERINGS</div>
            <h2>Featured products &amp; supplies.</h2>
          </div>
          <button className="under-link" onClick={() => onNavigate('/services')}>
            View full catalog <ArrowRight size={15} />
          </button>
        </div>
        <div className="product-grid">
          {featuredProducts.map((p) => (
            <article className="product-card" key={p.id}>
              <div className="product-image">
                <img src={p.image} alt={p.name} />
                {p.badge && <span className="product-badge">{p.badge}</span>}
              </div>
              <div className="product-info">
                <small className="product-brand">{p.brand}</small>
                <div className="product-name">{p.name}</div>
                <div className="product-meta">
                  <span>{p.pack}</span>
                  <span>{p.sku}</span>
                </div>
                <div className="product-bottom">
                  <b>{money(p.price)}</b>
                  <button
                    className="admin-outline-btn"
                    onClick={() => onNavigate('/services')}
                    style={{
                      border: '1px solid #dfe3dc',
                      background: '#f7f8f4',
                      padding: '6px 10px',
                      fontSize: 10,
                    }}
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CLIENT REVIEWS</div>
            <h2>Trusted by salons &amp; studios.</h2>
          </div>
          <button className="under-link" onClick={() => onNavigate('/testimonials')}>
            All testimonials <ArrowRight size={15} />
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {featuredTestimonials.map((t) => (
            <div
              key={t.id}
              style={{
                background: '#fff',
                border: '1px solid #e8e7e1',
                padding: 22,
              }}
            >
              <div style={{ display: 'flex', gap: 3, color: '#b18b54', marginBottom: 12 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="#b18b54" />
                ))}
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: '#2b3830' }}>
                “{t.quote}”
              </p>
              <div style={{ marginTop: 14, fontSize: 12 }}>
                <b>{t.name}</b>
                <div style={{ fontSize: 10, color: '#7c847f' }}>
                  {t.role}, {t.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section shop-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">BLOG &amp; INSIGHTS</div>
            <h2>Latest updates &amp; articles.</h2>
          </div>
          <button className="under-link" onClick={() => onNavigate('/blog')}>
            Read all articles <ArrowRight size={15} />
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 18,
          }}
        >
          {latestBlogs.map((b) => (
            <article
              key={b.id}
              style={{
                background: '#fff',
                border: '1px solid #e8e7e1',
                overflow: 'hidden',
              }}
            >
              <img
                src={b.image}
                alt={b.title}
                style={{ width: '100%', height: 170, objectFit: 'cover' }}
              />
              <div style={{ padding: 18 }}>
                <small style={{ color: '#8b7654', fontWeight: 700, fontSize: 10 }}>
                  {b.category} · {b.readTime}
                </small>
                <h3 style={{ fontSize: 15, margin: '8px 0' }}>{b.title}</h3>
                <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.6 }}>
                  {b.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

/* 2. ABOUT US PAGE */
export const AboutPage: React.FC<{ onNavigate?: (r: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const { data } = useCMS()
  const { about, home, clients } = data
  const aboutAny = about as unknown as {
    certifications?: string[]
    futureGoals?: string[]
  }
  const certifications = aboutAny.certifications ?? [
    'GST-Registered B2B Trade Entity',
    'SDS & Batch-Audit Compliance Workflow',
    'ISO-Aligned Packaging & Dispatch Checks',
  ]
  const futureGoals = aboutAny.futureGoals ?? [
    'Expand same-week B2B fulfillment across Tier-2 and Tier-3 cities in Western India.',
    'Roll out automated salon reorder schedules and QR-verified batch compliance logs.',
    'Launch dedicated academy procurement kits and multi-branch credit billing.',
  ]

  const go = (route: PageRoute) => {
    if (onNavigate) {
      onNavigate(route)
      return
    }
    window.history.pushState({}, '', route)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <section className="section">
      {/* 1. COMPANY INTRODUCTION */}
      <div className="eyebrow">
        <span /> 01 · COMPANY INTRODUCTION
      </div>
      <h2 style={{ fontSize: 38, maxWidth: 780 }}>{about.title}</h2>
      <p style={{ fontSize: 14, color: '#5c665e', maxWidth: 780, lineHeight: 1.85 }}>
        {about.eyebrow}: {about.summary}
      </p>

      <div className="benefit-strip" style={{ marginTop: 24 }}>
        {home.stats.map((st: { id: string; value: string; label: string }) => (
          <div key={st.id} style={{ padding: '12px', textAlign: 'center' }}>
            <span>
              <b style={{ fontSize: 20, color: '#183b2e' }}>{st.value}</b>
              <small style={{ fontSize: 10 }}>{st.label}</small>
            </span>
          </div>
        ))}
      </div>

      <img
        src={about.bannerUrl}
        alt={about.title}
        style={{
          width: '100%',
          height: 360,
          objectFit: 'cover',
          margin: '28px 0',
          borderRadius: 2,
        }}
      />

      {/* 2. OUR STORY & JOURNEY */}
      <div style={{ marginTop: 36 }}>
        <div className="eyebrow">02 · OUR STORY &amp; JOURNEY</div>
        <h3>How SalonSupply started and scaled.</h3>
        <p style={{ fontSize: 13, lineHeight: 1.9, color: '#455249', maxWidth: 840 }}>
          {about.story}
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            marginTop: 18,
          }}
        >
          {about.journey.map(
            (j: { id: string; year: string; title: string; description: string }) => (
              <div
                key={j.id}
                style={{
                  background: '#f1eee6',
                  border: '1px solid #e5e1d7',
                  padding: 20,
                }}
              >
                <b style={{ fontSize: 20, color: '#183b2e' }}>{j.year}</b>
                <div style={{ fontWeight: 700, fontSize: 13, margin: '8px 0 6px' }}>
                  {j.title}
                </div>
                <p style={{ fontSize: 12, color: '#5d665f', margin: 0, lineHeight: 1.6 }}>
                  {j.description}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* 3. MISSION & VISION */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">03 · MISSION &amp; VISION</div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 18,
            marginTop: 14,
          }}
        >
          <div style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 24 }}>
            <div className="eyebrow">OUR MISSION</div>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: '#455249', margin: 0 }}>
              {about.mission}
            </p>
          </div>
          <div style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 24 }}>
            <div className="eyebrow">OUR VISION</div>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: '#455249', margin: 0 }}>
              {about.vision}
            </p>
          </div>
        </div>
      </div>

      {/* 4. OUR CORE VALUES */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">04 · OUR CORE VALUES</div>
        <h3>Principles that guide every order.</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            marginTop: 14,
          }}
        >
          {about.values.map(
            (v: { id: string; title: string; description: string }) => (
              <div
                key={v.id}
                style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 22 }}
              >
                <b style={{ fontSize: 14, color: '#183b2e' }}>{v.title}</b>
                <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.7, marginTop: 8 }}>
                  {v.description}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* 5. WHAT WE DO */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">05 · WHAT WE DO</div>
        <h3>Core product lines &amp; trade solutions.</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 14,
            marginTop: 14,
          }}
        >
          {data.categories
            .filter((c: { id: string }) => c.id !== 'all')
            .map((c: { id: string; name: string; short: string; icon: string }) => (
              <div
                key={c.id}
                style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 18 }}
              >
                <div style={{ fontSize: 18, color: '#183b2e', marginBottom: 8 }}>
                  {c.icon}
                </div>
                <b style={{ fontSize: 13 }}>{c.name}</b>
                <div style={{ fontSize: 11, color: '#6c756e', marginTop: 4 }}>{c.short}</div>
              </div>
            ))}
        </div>
      </div>

      {/* 6. OUR UNIQUE SELLING PROPOSITION (USP) */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">06 · UNIQUE SELLING PROPOSITION</div>
        <h3>Why salons &amp; studios choose SalonSupply.</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            marginTop: 14,
          }}
        >
          {home.usps.map(
            (usp: { id: string; icon: string; title: string; description: string }) => (
              <div
                key={usp.id}
                style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 22 }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: '#edf3ed',
                    color: '#183b2e',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    marginBottom: 12,
                  }}
                >
                  {usp.icon}
                </div>
                <b style={{ fontSize: 14 }}>{usp.title}</b>
                <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.7, marginTop: 6 }}>
                  {usp.description}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* 7. LEADERSHIP & MANAGEMENT TEAM */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">07 · LEADERSHIP &amp; MANAGEMENT TEAM</div>
        <h3>Experienced operators behind the platform.</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 18,
            marginTop: 14,
          }}
        >
          {about.team.map(
            (m: { id: string; name: string; role: string; bio: string; image: string }) => (
              <div
                key={m.id}
                style={{
                  background: '#fff',
                  border: '1px solid #e8e7e1',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  style={{ width: '100%', height: 260, objectFit: 'cover', objectPosition: '50% 15%' }}
                />
                <div style={{ padding: 18 }}>
                  <b style={{ fontSize: 15 }}>{m.name}</b>
                  <div style={{ fontSize: 11, color: '#8b7654', margin: '4px 0 8px' }}>
                    {m.role}
                  </div>
                  <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.6, margin: 0 }}>
                    {m.bio}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 8. ACHIEVEMENTS, CERTIFICATIONS & PARTNERS */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">08 · ACHIEVEMENTS &amp; MILESTONES</div>
        <h3>Verified track record, certifications &amp; partners.</h3>
        <div style={{ display: 'grid', gap: 10, maxWidth: 840, marginTop: 14 }}>
          {about.achievements.map((item: string, idx: number) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: '#fff',
                border: '1px solid #e8e7e1',
                padding: '12px 16px',
                fontSize: 13,
              }}
            >
              <CheckCircle2 size={16} color="#365b44" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
            marginTop: 18,
          }}
        >
          {certifications.map((cert: string, i: number) => (
            <div
              key={i}
              style={{
                background: '#edf3ed',
                border: '1px solid #d5e0d6',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 12,
                fontWeight: 600,
                color: '#183b2e',
              }}
            >
              <ShieldCheck size={16} />
              <span>{cert}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
            marginTop: 18,
          }}
        >
          {clients.map(
            (cl: { id: string; name: string; type: string; industry: string }) => (
              <div
                key={cl.id}
                style={{
                  background: '#fff',
                  border: '1px solid #e8e7e1',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <Building2 size={18} color="#183b2e" />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{cl.name}</div>
                  <div style={{ fontSize: 10, color: '#7c847f' }}>{cl.type}</div>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 9. OUR BUSINESS APPROACH */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">09 · OUR BUSINESS APPROACH</div>
        <h3>Structured, transparent, and compliance-first execution.</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            marginTop: 14,
          }}
        >
          <div style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 20 }}>
            <b>1. Audit &amp; Spec Verification</b>
            <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.65 }}>
              Confirm pack counts, MOQs, and SDS/compliance documentation before publishing.
            </p>
          </div>
          <div style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 20 }}>
            <b>2. Live CMS Governance</b>
            <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.65 }}>
              Role-based editing for Super Admins, Content Editors, and HR Managers.
            </p>
          </div>
          <div style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 20 }}>
            <b>3. Predictable Restocking</b>
            <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.65 }}>
              Clear dispatch windows and proactive support for single and multi-branch studios.
            </p>
          </div>
        </div>
      </div>

      {/* 10. FUTURE GOALS & COMMITMENT + CTA */}
      <div style={{ marginTop: 48 }}>
        <div className="eyebrow">10 · FUTURE GOALS &amp; COMMITMENT</div>
        <h3>Expanding reliability across every salon chair.</h3>
        <div style={{ display: 'grid', gap: 10, maxWidth: 840, marginTop: 14 }}>
          {futureGoals.map((goal: string, i: number) => (
            <div
              key={i}
              style={{
                background: '#fff',
                border: '1px solid #e8e7e1',
                padding: '12px 16px',
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <ArrowRight size={15} color="#183b2e" />
              <span>{goal}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 32,
            background: '#183b2e',
            color: '#fff',
            padding: '32px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div className="eyebrow" style={{ color: '#c4b28e' }}>
              PARTNER WITH SALONSUPPLY
            </div>
            <h3 style={{ margin: '6px 0', fontSize: 24, color: '#fff' }}>
              Let&apos;s Build Something Great Together.
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: '#d4dfd7', maxWidth: 560 }}>
              Talk to our team for bulk salon pricing, multi-branch procurement, or strategic brand alliances.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="primary-btn" onClick={() => go('/contact')}>
              Contact Our Team <ArrowRight size={15} />
            </button>
            <button
              className="admin-outline-btn"
              style={{ background: '#fff', color: '#183b2e', border: 0 }}
              onClick={() => go('/services')}
            >
              Browse Catalog
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 3. SERVICES / PRODUCTS PAGE */
export const ServicesPage: React.FC = () => {
  const { data } = useCMS()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)

  const filtered = useMemo(
    () =>
      data.products.filter(
        (p) =>
          (category === 'all' || p.category === category) &&
          `${p.name} ${p.brand} ${p.sku} ${p.description}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [data.products, category, query]
  )

  return (
    <section className="section shop-section">
      <div className="section-heading shop-heading">
        <div>
          <div className="eyebrow">
            <span /> SERVICES &amp; PRODUCTS
          </div>
          <h2>Professional catalog &amp; pricing.</h2>
          <p>All listings, specs, and prices sync live from the Admin Panel.</p>
        </div>
        <div className="shop-controls">
          <label className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or SKU"
            />
          </label>
        </div>
      </div>

      <div className="filter-row">
        {data.categories.map((c) => (
          <button
            key={c.id}
            className={category === c.id ? 'filter active' : 'filter'}
            onClick={() => setCategory(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map((p) => (
          <article className="product-card" key={p.id}>
            <button className="product-image" onClick={() => setSelected(p)}>
              <img src={p.image} alt={p.name} />
              {p.badge && <span className="product-badge">{p.badge}</span>}
              <span className="quick-view">View specs</span>
            </button>
            <div className="product-info">
              <small className="product-brand">{p.brand}</small>
              <button className="product-name" onClick={() => setSelected(p)}>
                {p.name}
              </button>
              <div className="product-meta">
                <span>{p.pack}</span>
                <span>MOQ: {p.moq}</span>
              </div>
              <div className="product-bottom">
                <div>
                  <b>{money(p.price)}</b>
                  {p.compareAt && <del>{money(p.compareAt)}</del>}
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: p.inStock ? '#365b44' : '#9b7550',
                  }}
                >
                  {p.inStock ? 'In stock' : 'Review'}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">No products match your search.</div>
      )}

      {selected && (
        <div
          className="overlay modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div className="product-modal">
            <button className="modal-close icon-btn" onClick={() => setSelected(null)}>
              <X />
            </button>
            <img src={selected.image} alt={selected.name} />
            <div className="modal-content">
              <small className="product-brand">
                {selected.brand} · {selected.sku}
              </small>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
              <div className="modal-price">
                {money(selected.price)} <small>/ {selected.pack}</small>
              </div>
              <div className="spec-list">
                <div>
                  <span>MOQ</span>
                  <b>{selected.moq}</b>
                </div>
                {Object.entries(selected.specs).map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <button className="primary-btn full" onClick={() => setSelected(null)}>
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* 4. BLOG / INSIGHTS PAGE */
export const BlogPage: React.FC = () => {
  const { data } = useCMS()
  const [cat, setCat] = useState('All')
  const [activePost, setActivePost] = useState<BlogPost | null>(null)

  const published = data.blogs.filter((b) => b.published)
  const categories = ['All', ...Array.from(new Set(published.map((b) => b.category)))]
  const filtered = published.filter((b) => cat === 'All' || b.category === cat)

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> BLOG &amp; INSIGHTS
      </div>
      <h2>Industry updates, guides &amp; news.</h2>

      <div className="filter-row" style={{ marginTop: 22 }}>
        {categories.map((c) => (
          <button
            key={c}
            className={cat === c ? 'filter active' : 'filter'}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 20,
        }}
      >
        {filtered.map((post) => (
          <article
            key={post.id}
            style={{
              background: '#fff',
              border: '1px solid #e8e7e1',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img
              src={post.image}
              alt={post.title}
              style={{ width: '100%', height: 190, objectFit: 'cover' }}
            />
            <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <small style={{ color: '#8b7654', fontWeight: 700, fontSize: 10 }}>
                {post.category} · {post.date} · {post.readTime}
              </small>
              <h3 style={{ fontSize: 17, margin: '10px 0' }}>{post.title}</h3>
              <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.7, flex: 1 }}>
                {post.excerpt}
              </p>
              <button
                className="under-link"
                style={{ width: 'fit-content', background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0 }}
                onClick={() => setActivePost(post)}
              >
                Read article <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePost && (
        <div
          className="overlay modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setActivePost(null)
          }}
        >
          <div
            style={{
              background: '#fff',
              width: 'min(720px, 100%)',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: 28,
              position: 'relative',
            }}
          >
            <button
              className="icon-btn"
              style={{ position: 'absolute', right: 14, top: 14 }}
              onClick={() => setActivePost(null)}
            >
              <X />
            </button>
            <small style={{ color: '#8b7654', fontWeight: 700 }}>
              {activePost.category} · By {activePost.author} · {activePost.date}
            </small>
            <h2 style={{ fontSize: 26, margin: '10px 0 18px' }}>{activePost.title}</h2>
            <img
              src={activePost.image}
              alt={activePost.title}
              style={{ width: '100%', height: 260, objectFit: 'cover', marginBottom: 18 }}
            />
            {activePost.content.split('\n\n').map((para, i) => (
              <p key={i} style={{ fontSize: 13, lineHeight: 1.85, color: '#39463d' }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* 5. CAREERS PAGE */
export const CareersPage: React.FC = () => {
  const { data, updateData } = useCMS()
  const activeJobs = data.careers.filter((j) => j.active)
  const [applyingFor, setApplyingFor] = useState<JobOpening | null>(null)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [portfolioUrl, setPortfolioUrl] = useState('')
  const [coverNote, setCoverNote] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const submitApplication = (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    if (!applyingFor) return
    if (!sanitizeText(fullName) || !isValidEmail(email) || !isValidUrl(portfolioUrl)) {
      setErr('Please enter a valid name, email address, and optional URL (https://...).')
      return
    }
    updateData((prev) => ({
      ...prev,
      applications: [
        {
          id: `app-${Date.now()}`,
          jobId: applyingFor.id,
          jobTitle: applyingFor.title,
          fullName: sanitizeText(fullName),
          email: email.trim(),
          phone: sanitizeText(phone),
          portfolioUrl: portfolioUrl.trim(),
          coverNote: sanitizeText(coverNote),
          submittedAt: new Date().toISOString().slice(0, 10),
          status: 'New',
        },
        ...prev.applications,
      ],
    }))
    setApplyingFor(null)
    setFullName('')
    setEmail('')
    setPhone('')
    setPortfolioUrl('')
    setCoverNote('')
    setMsg('Application submitted! Our HR team can now review it inside /admin.')
  }

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> CAREERS &amp; INTERNSHIPS
      </div>
      <h2>Build the future of salon supply with us.</h2>
      {msg && (
        <div
          style={{
            background: '#edf6ed',
            color: '#2e5d38',
            padding: 14,
            margin: '18px 0',
            fontSize: 13,
          }}
        >
          {msg}
        </div>
      )}

      <div style={{ display: 'grid', gap: 16, marginTop: 24 }}>
        {activeJobs.map((job) => (
          <div
            key={job.id}
            style={{
              background: '#fff',
              border: '1px solid #e8e7e1',
              padding: 24,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <span className="product-badge" style={{ position: 'static' }}>
                  {job.type}
                </span>
                <span style={{ fontSize: 11, color: '#6c756e' }}>
                  <Briefcase size={12} style={{ verticalAlign: 'middle' }} />{' '}
                  {job.department} · {job.location} · {job.experience}
                </span>
              </div>
              <h3 style={{ margin: '6px 0 8px', fontSize: 18 }}>{job.title}</h3>
              <p style={{ fontSize: 13, color: '#4d5950', lineHeight: 1.7 }}>
                {job.description}
              </p>
              <p style={{ fontSize: 12, color: '#7c847f', marginBottom: 0 }}>
                <b>Requirements:</b> {job.requirements}
              </p>
            </div>
            <button
              className="primary-btn"
              onClick={() => {
                setApplyingFor(job)
                setErr('')
              }}
            >
              Apply Now <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>

      {applyingFor && (
        <div
          className="overlay modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setApplyingFor(null)
          }}
        >
          <form
            onSubmit={submitApplication}
            style={{
              background: '#fff',
              width: 'min(560px, 100%)',
              padding: 28,
              display: 'grid',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <small style={{ color: '#8b7654', fontWeight: 700 }}>
                  ONLINE APPLICATION
                </small>
                <h3 style={{ margin: '4px 0 0' }}>{applyingFor.title}</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setApplyingFor(null)}>
                <X />
              </button>
            </div>
            {err && (
              <div style={{ background: '#fff1ed', color: '#a34a2e', padding: 10, fontSize: 12 }}>
                {err}
              </div>
            )}
            <input
              required
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{ padding: 11, border: '1px solid #d9ddd7' }}
            />
            <input
              required
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: 11, border: '1px solid #d9ddd7' }}
            />
            <input
              required
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ padding: 11, border: '1px solid #d9ddd7' }}
            />
            <input
              placeholder="Resume / Portfolio URL (https://...)"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              style={{ padding: 11, border: '1px solid #d9ddd7' }}
            />
            <textarea
              rows={3}
              placeholder="Short cover note"
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              style={{ padding: 11, border: '1px solid #d9ddd7' }}
            />
            <button type="submit" className="primary-btn full">
              Submit Application
            </button>
          </form>
        </div>
      )}
    </section>
  )
}

/* 6. CONTACT US PAGE */
export const ContactPage: React.FC = () => {
  const { data, updateData } = useCMS()
  const { contact } = data
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  })
  const [sent, setSent] = useState('')
  const [err, setErr] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    if (!sanitizeText(form.fullName) || !isValidEmail(form.email) || !sanitizeText(form.message)) {
      setErr('Please provide your name, a valid email address, and your message.')
      return
    }
    updateData((prev) => ({
      ...prev,
      enquiries: [
        {
          id: `enq-${Date.now()}`,
          fullName: sanitizeText(form.fullName),
          email: form.email.trim(),
          phone: sanitizeText(form.phone),
          company: sanitizeText(form.company),
          subject: sanitizeText(form.subject || 'General Enquiry'),
          message: sanitizeText(form.message),
          submittedAt: new Date().toISOString().slice(0, 10),
          status: 'New',
        },
        ...prev.enquiries,
      ],
    }))
    setForm({ fullName: '', email: '', phone: '', company: '', subject: '', message: '' })
    setSent('Thank you! Your enquiry has been saved and is visible in the Admin Panel.')
  }

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> CONTACT US
      </div>
      <h2>Get in touch with our team.</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 28,
          marginTop: 26,
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid #e8e7e1',
            padding: 26,
            display: 'grid',
            gap: 16,
            alignContent: 'start',
          }}
        >
          <h3 style={{ margin: 0 }}>{contact.companyName}</h3>
          <div style={{ display: 'flex', gap: 10, fontSize: 13 }}>
            <Mail size={16} color="#183b2e" /> <span>{contact.email}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 13 }}>
            <Phone size={16} color="#183b2e" /> <span>{contact.phone}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 13 }}>
            <MapPin size={16} color="#183b2e" style={{ flexShrink: 0 }} />{' '}
            <span>{contact.address}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 13 }}>
            <Clock size={16} color="#183b2e" /> <span>{contact.supportHours}</span>
          </div>
          {contact.mapUrl && (
            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="under-link"
              style={{ width: 'fit-content' }}
            >
              Open in Google Maps <ExternalLink size={13} />
            </a>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: '#fff',
            border: '1px solid #e8e7e1',
            padding: 26,
            display: 'grid',
            gap: 13,
          }}
        >
          <h3 style={{ margin: 0 }}>Send an enquiry</h3>
          {sent && (
            <div style={{ background: '#edf6ed', color: '#2e5d38', padding: 10, fontSize: 12 }}>
              {sent}
            </div>
          )}
          {err && (
            <div style={{ background: '#fff1ed', color: '#a34a2e', padding: 10, fontSize: 12 }}>
              {err}
            </div>
          )}
          <input
            required
            placeholder="Full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <input
            placeholder="Phone / WhatsApp"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <input
            placeholder="Salon / Company name"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <textarea
            required
            rows={4}
            placeholder="How can we help your business?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            style={{ padding: 11, border: '1px solid #d9ddd7' }}
          />
          <button type="submit" className="primary-btn">
            Submit Enquiry <ArrowRight size={15} />
          </button>
        </form>
      </div>
    </section>
  )
}

/* 7. OUR CLIENTS / PARTNERS PAGE */
export const ClientsPage: React.FC = () => {
  const { data } = useCMS()
  const [filter, setFilter] = useState('All')
  const types = ['All', 'Client', 'Strategic Partner', 'Brand Alliance']
  const list = data.clients.filter((c) => filter === 'All' || c.type === filter)

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> CLIENTS &amp; PARTNERS
      </div>
      <h2>Alliances built on trust and reliability.</h2>
      <div className="filter-row" style={{ marginTop: 22 }}>
        {types.map((t) => (
          <button
            key={t}
            className={filter === t ? 'filter active' : 'filter'}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 18,
        }}
      >
        {list.map((c) => (
          <div
            key={c.id}
            style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 24 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <Building2 size={24} color="#183b2e" />
              <span className="product-badge" style={{ position: 'static' }}>
                {c.type}
              </span>
            </div>
            <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>{c.name}</h3>
            <small style={{ color: '#8b7654' }}>{c.industry}</small>
            <p style={{ fontSize: 12, color: '#6c756e', lineHeight: 1.7 }}>
              {c.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 8. TESTIMONIALS / REVIEWS PAGE */
export const TestimonialsPage: React.FC = () => {
  const { data } = useCMS()
  const avg = data.testimonials.length
    ? (
        data.testimonials.reduce((s, t) => s + t.rating, 0) /
        data.testimonials.length
      ).toFixed(1)
    : '0.0'

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span /> TESTIMONIALS &amp; REVIEWS
          </div>
          <h2>What our salon partners say.</h2>
        </div>
        <div
          style={{
            background: '#fff',
            border: '1px solid #e8e7e1',
            padding: '12px 18px',
            textAlign: 'center',
          }}
        >
          <b style={{ fontSize: 24, color: '#183b2e' }}>{avg} / 5</b>
          <div style={{ fontSize: 10, color: '#7c847f' }}>
            Based on {data.testimonials.length} reviews
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 18,
        }}
      >
        {data.testimonials.map((t) => (
          <div
            key={t.id}
            style={{ background: '#fff', border: '1px solid #e8e7e1', padding: 24 }}
          >
            <div style={{ display: 'flex', gap: 3, color: '#b18b54', marginBottom: 12 }}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={15} fill="#b18b54" />
              ))}
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: '#2b3830' }}>
              “{t.quote}”
            </p>
            <div style={{ marginTop: 16 }}>
              <b>{t.name}</b>
              <div style={{ fontSize: 11, color: '#7c847f' }}>
                {t.role}, {t.company} · {t.date}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 9. FAQS PAGE */
export const FAQsPage: React.FC = () => {
  const { data } = useCMS()
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(data.faqs[0]?.id ?? null)

  const filtered = data.faqs.filter((f) =>
    `${f.question} ${f.answer} ${f.category}`
      .toLowerCase()
      .includes(query.toLowerCase())
  )

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> FREQUENTLY ASKED QUESTIONS
      </div>
      <h2>Answers to common questions.</h2>
      <label className="search-box" style={{ maxWidth: 360, margin: '22px 0' }}>
        <Search size={16} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQs..."
          style={{ width: '100%' }}
        />
      </label>
      <div style={{ display: 'grid', gap: 10, maxWidth: 820 }}>
        {filtered.map((faq) => {
          const isOpen = openId === faq.id
          return (
            <div
              key={faq.id}
              style={{ background: '#fff', border: '1px solid #e8e7e1' }}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 0,
                  padding: '18px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'left',
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                <span>
                  <small style={{ color: '#8b7654', display: 'block', fontSize: 10 }}>
                    {faq.category}
                  </small>
                  {faq.question}
                </span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {isOpen && (
                <div
                  style={{
                    padding: '0 20px 18px',
                    fontSize: 13,
                    color: '#5a665d',
                    lineHeight: 1.75,
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* 10. PRIVACY POLICY & TERMS PAGE */
export const LegalPage: React.FC = () => {
  const { data } = useCMS()
  const [tab, setTab] = useState<'privacy' | 'terms' | 'cookies' | 'shipping'>('privacy')

  const contentMap = {
    privacy: { title: 'Privacy Policy', body: data.legal.privacyPolicy },
    terms: { title: 'Terms of Service', body: data.legal.termsOfService },
    cookies: { title: 'Cookie & Storage Policy', body: data.legal.cookiePolicy },
    shipping: { title: 'Shipping & Refund Policy', body: data.legal.shippingRefundPolicy },
  }

  return (
    <section className="section">
      <div className="eyebrow">
        <span /> LEGAL &amp; POLICIES
      </div>
      <h2>Privacy Policy &amp; Terms of Service</h2>
      <p style={{ fontSize: 12, color: '#7c847f' }}>
        Last updated: {data.legal.lastUpdated}
      </p>

      <div className="filter-row" style={{ marginTop: 22 }}>
        <button
          className={tab === 'privacy' ? 'filter active' : 'filter'}
          onClick={() => setTab('privacy')}
        >
          Privacy Policy
        </button>
        <button
          className={tab === 'terms' ? 'filter active' : 'filter'}
          onClick={() => setTab('terms')}
        >
          Terms of Service
        </button>
        <button
          className={tab === 'cookies' ? 'filter active' : 'filter'}
          onClick={() => setTab('cookies')}
        >
          Cookies
        </button>
        <button
          className={tab === 'shipping' ? 'filter active' : 'filter'}
          onClick={() => setTab('shipping')}
        >
          Shipping &amp; Refunds
        </button>
      </div>

      <div
        style={{
          background: '#fff',
          border: '1px solid #e8e7e1',
          padding: 28,
          maxWidth: 860,
        }}
      >
        <h3 style={{ marginTop: 0 }}>{contentMap[tab].title}</h3>
        {contentMap[tab].body.split('\n\n').map((p, i) => (
          <p key={i} style={{ fontSize: 13, lineHeight: 1.85, color: '#424e45' }}>
            {p}
          </p>
        ))}
      </div>
    </section>
  )
}
