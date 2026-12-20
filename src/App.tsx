<<<<<<< HEAD
import { useMemo, useState } from 'react'
import { Search, ShoppingBag, Menu, X, Plus, Minus, ArrowRight, ShieldCheck, Truck, Repeat2, Headphones, ChevronDown, SlidersHorizontal, CheckCircle2 } from 'lucide-react'
import { categories, products, type Product } from './data'

type CartLine = { product: Product; qty: number }
const money = (n:number) => n === 0 ? 'Price on request' : `₹${n.toLocaleString('en-IN')}`

export default function App() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [sort, setSort] = useState('featured')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'all' || p.category === category) &&
      `${p.name} ${p.brand} ${p.sku} ${p.category}`.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price)
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price)
    return list
  }, [category, query, sort])

  const count = cart.reduce((n, l) => n + l.qty, 0)
  const subtotal = cart.reduce((n, l) => n + l.product.price*l.qty, 0)
  const add = (p:Product) => {
    if (!p.inStock || p.price === 0) { setNotice('This item is not available for ordering yet.'); return }
    setCart(old => {
      const found = old.find(l => l.product.id === p.id)
      return found ? old.map(l => l.product.id === p.id ? {...l, qty:l.qty+1} : l) : [...old,{product:p,qty:1}]
    })
    setNotice(`${p.name} added to your cart`)
    setCartOpen(true)
    setTimeout(() => setNotice(''), 2600)
  }
  const changeQty = (id:string, delta:number) => setCart(old => old.map(l => l.product.id===id ? {...l,qty:Math.max(1,l.qty+delta)} : l))
  const remove = (id:string) => setCart(old => old.filter(l => l.product.id!==id))

  return <div className="app-shell">
    <div className="announcement">TRADE-ONLY SUPPLIES · BUILT FOR SALONS & BARBERS <span>Wholesale ordering, made simple</span></div>
    <header className="header">
      <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Open menu">{mobileMenu?<X/>:<Menu/>}</button>
      <a className="brand" href="#" onClick={e=>{e.preventDefault();setCategory('all')}}><span className="brand-mark">S</span><span>salon<span className="brand-light">supply</span><small>PROFESSIONAL TRADE</small></span></a>
      <nav className={mobileMenu?'nav open':'nav'}>
        <a href="#shop" onClick={()=>{setCategory('all');setMobileMenu(false)}}>Shop all</a>
        <a href="#categories" onClick={()=>setMobileMenu(false)}>Categories</a>
        <a href="#why" onClick={()=>setMobileMenu(false)}>Why SalonSupply</a>
        <a href="#support" onClick={()=>setMobileMenu(false)}>Support</a>
      </nav>
      <div className="header-actions">
        <button className="account-link" onClick={()=>setNotice('Customer accounts will be enabled in the next development phase.')}>Business login</button>
        <button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/> <span>Cart</span><b>{count}</b></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span/> THE PROFESSIONALS' SUPPLY PARTNER</div>
          <h1>Everything your salon needs.<br/><em>Delivered to your door.</em></h1>
          <p>Professional salon and barber consumables, thoughtfully sourced and easy to reorder. Spend less time sourcing and more time serving clients.</p>
          <div className="hero-actions"><a className="primary-btn" href="#shop">Shop supplies <ArrowRight size={17}/></a><button className="text-btn" onClick={()=>setNotice('Business registration will be enabled in Phase 2.')}>Register your business</button></div>
          <div className="hero-proof"><span><ShieldCheck size={16}/> Business-first ordering</span><span><Repeat2 size={16}/> Easy repeat orders</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=90" alt="Professional salon interior"/>
          <div className="floating-note"><span className="note-icon">✦</span><span><b>Made for professionals</b><small>Your everyday essentials, together.</small></span></div>
        </div>
      </section>

      <section className="benefit-strip">
        <div><Truck/><span><b>Convenient delivery</b><small>To your business address</small></span></div>
        <div><ShieldCheck/><span><b>Product transparency</b><small>Clear specs & pack sizes</small></span></div>
        <div><Repeat2/><span><b>Built for reordering</b><small>Restock without the hassle</small></span></div>
        <div><Headphones/><span><b>Business support</b><small>Help when you need it</small></span></div>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading"><div><div className="eyebrow">SHOP BY NEED</div><h2>Essentials for every station.</h2></div><a href="#shop" className="under-link" onClick={()=>setCategory('all')}>View all products <ArrowRight size={16}/></a></div>
        <div className="category-grid">
          {categories.slice(1).map(c=><button className={`category-card ${category===c.id?'active':''}`} key={c.id} onClick={()=>{setCategory(c.id);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}}><span className="category-icon">{c.icon}</span><b>{c.name}</b><small>{c.short}</small><ArrowRight size={16}/></button>)}
        </div>
      </section>

      <section className="section shop-section" id="shop">
        <div className="section-heading shop-heading"><div><div className="eyebrow">THE SALONSUPPLY CATALOGUE</div><h2>Shop professional supplies.</h2><p>Practical essentials for your day-to-day business.</p></div><div className="shop-controls"><label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products or SKU"/></label><label className="sort-box"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></label></div></div>
        <div className="filter-row">{categories.map(c=><button key={c.id} className={category===c.id?'filter active':'filter'} onClick={()=>setCategory(c.id)}>{c.name}</button>)}</div>
        <div className="product-grid">
          {filtered.map(p=><article className="product-card" key={p.id}>
            <button className="product-image" onClick={()=>setSelected(p)}><img src={p.image} alt={p.name}/>{p.badge&&<span className="product-badge">{p.badge}</span>}<span className="quick-view">Quick view</span></button>
            <div className="product-info"><small className="product-brand">{p.brand}</small><button className="product-name" onClick={()=>setSelected(p)}>{p.name}</button><div className="product-meta"><span>{p.pack}</span><span>SKU: {p.sku}</span></div><div className="product-bottom"><div><b>{money(p.price)}</b>{p.compareAt&&<del>{money(p.compareAt)}</del>}</div><button className="add-btn" disabled={!p.inStock||p.price===0} onClick={()=>add(p)} aria-label={`Add ${p.name} to cart`}><Plus size={18}/></button></div>{!p.inStock&&<small className="unavailable">Unavailable pending verification</small>}</div>
          </article>)}
        </div>
        {filtered.length===0&&<div className="empty-state">No products match that search. Try another product name or SKU.</div>}
      </section>

      <section className="bulk-banner"><div><div className="eyebrow">BUY FOR YOUR BUSINESS</div><h2>Ordering for more than one chair?</h2><p>Tell us what your salon uses and we'll help you plan your regular supply requirements.</p></div><button className="light-btn" onClick={()=>setNotice('Bulk enquiry workflow will be enabled in Phase 2.')}>Enquire about bulk orders <ArrowRight size={16}/></button></section>

      <section className="section why-section" id="why"><div className="why-intro"><div className="eyebrow">A BETTER WAY TO RESTOCK</div><h2>Less sourcing.<br/><em>More doing.</em></h2><p>SalonSupply is designed around the everyday realities of running a salon or barber shop: dependable essentials, clear product information and a simpler way to replenish stock.</p></div><div className="why-points"><div><span>01</span><section><b>One focused catalogue</b><p>Find core salon and barber consumables in one convenient place.</p></section></div><div><span>02</span><section><b>Clear product details</b><p>Pack sizes, compatibility and important product information up front.</p></section></div><div><span>03</span><section><b>Designed for repeat business</b><p>A purchasing experience built around the supplies your team uses every day.</p></section></div></div></section>

      <section className="cta-section" id="support"><div><div className="eyebrow">HERE TO HELP YOUR BUSINESS</div><h2>Need help finding the right supply?</h2><p>Our business support team can help with product questions and bulk enquiries.</p></div><button className="primary-btn" onClick={()=>setNotice('Connect your official business phone and email to activate support.')}>Contact business support <ArrowRight size={17}/></button></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand brand-footer" href="#"><span className="brand-mark">S</span><span>salon<span className="brand-light">supply</span><small>PROFESSIONAL TRADE</small></span></a><p>Professional salon and barber essentials, made easier to source.</p><div className="footer-links"><a href="#shop">Shop</a><a href="#categories">Categories</a><a href="#support">Contact</a><button onClick={()=>setNotice('Policy pages will be completed before production launch.')}>Policies</button></div></div><div className="footer-bottom"><span>© 2026 SalonSupply. All rights reserved.</span><span>Built for salon professionals in India.</span></div></footer>

    {notice&&<div className="toast"><CheckCircle2 size={17}/>{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="drawer"><div className="drawer-head"><div><small>YOUR ORDER</small><h3>Shopping cart <span>({count})</span></h3></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>
      {cart.length===0?<div className="cart-empty"><ShoppingBag size={34}/><h4>Your cart is waiting.</h4><p>Add the essentials your business needs.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Continue shopping</button></div>:<>
      <div className="cart-lines">{cart.map(l=><div className="cart-line" key={l.product.id}><img src={l.product.image} alt=""/><div className="cart-line-info"><b>{l.product.name}</b><small>{l.product.pack}</small><strong>{money(l.product.price*l.qty)}</strong><div className="qty-control"><button onClick={()=>changeQty(l.product.id,-1)}><Minus size={13}/></button><span>{l.qty}</span><button onClick={()=>changeQty(l.product.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>remove(l.product.id)}>Remove</button></div></div></div>)}</div>
      <div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Taxes and delivery will be calculated at checkout.</small><button className="primary-btn full" onClick={()=>setNotice('Checkout will be activated after backend, tax and payment configuration.')}>Proceed to checkout <ArrowRight size={16}/></button><button className="continue-link" onClick={()=>setCartOpen(false)}>Continue shopping</button></div></>}
    </aside></div>}
    {selected&&<div className="overlay modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="product-modal"><button className="modal-close icon-btn" onClick={()=>setSelected(null)}><X/></button><img src={selected.image} alt={selected.name}/><div className="modal-content"><small className="product-brand">{selected.brand} · {selected.sku}</small><h3>{selected.name}</h3><p>{selected.description}</p><div className="modal-price">{money(selected.price)} <small>/ {selected.pack}</small></div><div className="spec-list">{Object.entries(selected.specs).map(([k,v])=><div key={k}><span>{k}</span><b>{v}</b></div>)}</div><button className="primary-btn full" disabled={!selected.inStock||selected.price===0} onClick={()=>{add(selected);setSelected(null)}}>{selected.inStock&&selected.price>0?'Add to cart':'Not available for ordering'} <ArrowRight size={16}/></button></div></div></div>}
  </div>
=======
import { useEffect, useState } from 'react'
import { PageRoute } from './types'
import { CMSProvider } from './cmsStore'
import { Layout } from './components/Layout'
import {
  HomePage,
  AboutPage,
  ServicesPage,
  BlogPage,
  CareersPage,
  ContactPage,
  ClientsPage,
  TestimonialsPage,
  FAQsPage,
  LegalPage,
} from './components/Pages'
import Admin from './Admin'

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/blog',
  '/careers',
  '/contact',
  '/clients',
  '/testimonials',
  '/faqs',
  '/legal',
  '/admin',
]

function parseRoute(): PageRoute {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (VALID_ROUTES.includes(path as PageRoute)) {
    return path as PageRoute
  }
  const hash = window.location.hash.replace(/^#/, '') || '/'
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute
  }
  return '/'
}

function RouterView() {
  const [route, setRoute] = useState<PageRoute>(parseRoute)

  useEffect(() => {
    const onPop = () => setRoute(parseRoute())
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onPop)
    }
  }, [])

  const navigate = (next: PageRoute) => {
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next)
    }
    setRoute(next)
  }

  if (route === '/admin') {
    return <Admin />
  }

  return (
    <Layout currentRoute={route} onNavigate={navigate}>
      {route === '/' && <HomePage onNavigate={navigate} />}
      {route === '/about' && <AboutPage />}
      {route === '/services' && <ServicesPage />}
      {route === '/blog' && <BlogPage />}
      {route === '/careers' && <CareersPage />}
      {route === '/contact' && <ContactPage />}
      {route === '/clients' && <ClientsPage />}
      {route === '/testimonials' && <TestimonialsPage />}
      {route === '/faqs' && <FAQsPage />}
      {route === '/legal' && <LegalPage />}
    </Layout>
  )
}

export default function App() {
  return (
    <CMSProvider>
      <RouterView />
    </CMSProvider>
  )
>>>>>>> bb8bd2d (All the required changes are done)
}
