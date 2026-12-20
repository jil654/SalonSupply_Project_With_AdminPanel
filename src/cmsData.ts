import { CMSData } from './types'

export const initialCMSData: CMSData = {
  home: {
    heroEyebrow: 'B2B Salon & Barber Supply Platform',
    heroTitle: 'Professional supplies, simplified.',
    heroSubtitle:
      'Reliable salon consumables, transparent wholesale pricing, and fast fulfillment built for busy salons, barbershops, and grooming studios.',
    heroPrimaryCta: 'Explore Products',
    heroSecondaryCta: 'Contact Sales',
    heroBannerUrl:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85',
    introVideoUrl: '',
    visionTitle: 'Our Vision',
    visionText:
      'To become India’s most trusted digital procurement partner for salons and barbershops by combining verified quality, transparent pricing, and effortless online ordering.',
    usps: [
      {
        id: 'usp-1',
        title: 'Verified Quality Standards',
        description:
          'Every consumable is vetted for daily professional use with clear pack specs and compliance review.',
        icon: '✓',
      },
      {
        id: 'usp-2',
        title: 'Transparent Wholesale Pricing',
        description:
          'Clear MOQs, GST-ready invoicing, and honest bulk discounts with zero hidden fees.',
        icon: '₹',
      },
      {
        id: 'usp-3',
        title: 'Fast Reliable Dispatch',
        description:
          'Predictable restocking schedules so your chairs never run out of capes, strips, or foils.',
        icon: '⚡',
      },
      {
        id: 'usp-4',
        title: 'Dedicated B2B Support',
        description:
          'Direct WhatsApp, phone, and email support tailored for single studios and multi-branch chains.',
        icon: '★',
      },
    ],
    stats: [
      { id: 'st-1', value: '500+', label: 'Active Salons & Studios' },
      { id: 'st-2', value: '98.5%', label: 'On-Time Dispatch Rate' },
      { id: 'st-3', value: '120+', label: 'Core Consumable SKUs' },
      { id: 'st-4', value: '4.9/5', label: 'Average Client Rating' },
    ],
  },
  about: {
    eyebrow: 'About SalonSupply',
    title: 'Built to keep every chair running smoothly.',
    summary:
      'Founded to eliminate the friction of offline salon procurement, SalonSupply connects professional grooming businesses directly with reliable, quality-checked consumables.',
    mission:
      'Deliver consistent, hygienic, and competitively priced salon essentials with digital convenience and responsive customer support.',
    vision:
      'Empower every independent barber, salon owner, and studio chain to scale confidently without supply-chain headaches.',
    story:
      'SalonSupply began after watching busy salon owners spend hours chasing inconsistent local distributors for basic items like cutting capes, neck strips, and colouring foils. We built a streamlined digital catalog backed by an independent Admin CMS so our team can keep pricing, stock, compliance notes, and customer resources accurate in real time.',
    bannerUrl:
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=85',
    values: [
      {
        id: 'val-1',
        title: 'Hygiene First',
        description: 'Single-use and reusable essentials prioritized for client safety.',
      },
      {
        id: 'val-2',
        title: 'Radical Transparency',
        description: 'Honest specs, clear compliance statuses, and straightforward pricing.',
      },
      {
        id: 'val-3',
        title: 'Customer Reliability',
        description: 'Consistent stock availability and proactive order communication.',
      },
    ],
    certifications: [
      'GST-Registered B2B Trade Entity',
      'SDS & Batch-Audit Compliance Workflow',
      'ISO-Aligned Packaging & Dispatch Checks',
    ],
    futureGoals: [
      'Expand same-week B2B fulfillment across Tier-2 and Tier-3 cities in Western India.',
      'Roll out automated salon reorder schedules and QR-verified batch compliance logs.',
      'Launch dedicated academy procurement kits and multi-branch credit billing.',
    ],
    achievements: [
      'Trusted by 500+ salons, barbershops, and grooming academies across Gujarat & Western India.',
      'Zero-surprise compliance workflow for restricted professional chemical products.',
      '98.5% repeat reorder satisfaction rate among quarterly B2B partners.',
      'Fully digital CMS-driven catalog enabling instant updates without developer downtime.',
    ],
    team: [
      {
        id: 'tm-1',
        name: 'Jil Sojitra',
        role: 'Head of technology',
        bio: 'Leads technology strategy, full-stack web and mobile app development, CMS architecture, and platform reliability. Responsible for keeping the storefront, admin panel, and digital ordering systems fast, secure, and scalable.',
        image: '/images/team/team-1.jpg',
      },
      {
        id: 'tm-2',
        name: 'Eesha Malkari',
        role: 'Head of marketing',
        bio: 'Leads brand positioning, digital marketing campaigns, B2B lead generation, and salon partner outreach. Responsible for growing market awareness, customer acquisition, and consistent brand communication.',
        image: '/images/team/team-2.jpg',
      },
      {
        id: 'tm-3',
        name: 'Yashaswini Pulla',
        role: 'Head of operations',
        bio: 'Leads warehouse inventory management, vendor coordination, dispatch SLAs, and bulk order fulfillment. Responsible for smooth day-to-day execution and reliable, on-time deliveries to partner salons.',
        image: '/images/team/team-3.jpg',
      },
    ],
    journey: [
      {
        id: 'j-1',
        year: '2023',
        title: 'The Idea & Pilot',
        description: 'Started supplying 25 local barbershops with disposable capes and neck strips.',
      },
      {
        id: 'j-2',
        year: '2024',
        title: 'Expanded Catalog',
        description: 'Added colouring foils, razor cartridges, and dedicated B2B pricing tiers.',
      },
      {
        id: 'j-3',
        year: '2025',
        title: 'Regional Growth',
        description: 'Crossed 300+ partner salons with same-week fulfillment across major cities.',
      },
      {
        id: 'j-4',
        year: '2026',
        title: 'Dynamic CMS Platform',
        description: 'Launched our unified 10-page web platform and role-based Admin Panel.',
      },
    ],
  },
  categories: [
    { id: 'all', name: 'All products', short: 'Shop everything', icon: '✦' },
    { id: 'capes', name: 'Cutting capes', short: 'Disposable & reusable', icon: '◈' },
    { id: 'neck-strips', name: 'Neck strips', short: 'Soft & hygienic', icon: '▤' },
    { id: 'razors', name: 'Razor cartridges', short: 'Single-use essentials', icon: '⌁' },
    { id: 'foils', name: 'Hair foils', short: 'Colouring essentials', icon: '▧' },
    { id: 'developer', name: 'Developer peroxide', short: 'Professional use', icon: '◉' },
  ],
  products: [
    {
      id: 'cape-001',
      name: 'Professional Disposable Cutting Cape',
      category: 'capes',
      brand: 'SalonSupply Select',
      sku: 'SS-CAP-001',
      pack: 'Pack of 50',
      price: 499,
      compareAt: 599,
      description: 'Lightweight disposable cutting capes for busy salon and barber stations.',
      image:
        'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
      badge: 'Popular',
      moq: 1,
      inStock: true,
      specs: {
        'Pack size': '50 pieces',
        Material: 'Disposable non-woven material',
        Use: 'Single use',
        Colour: 'White',
      },
    },
    {
      id: 'cape-002',
      name: 'Water-Resistant Salon Cape',
      category: 'capes',
      brand: 'SalonSupply Select',
      sku: 'SS-CAP-002',
      pack: 'Pack of 10',
      price: 349,
      description: 'Water-resistant cape option for everyday cutting and styling services.',
      image:
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85',
      moq: 1,
      inStock: true,
      specs: {
        'Pack size': '10 pieces',
        Material: 'Confirm with supplier',
        Use: 'Reusable / care as labelled',
      },
    },
    {
      id: 'neck-001',
      name: 'Soft Disposable Neck Strips',
      category: 'neck-strips',
      brand: 'ProBarber',
      sku: 'SS-NEC-001',
      pack: 'Pack of 100',
      price: 129,
      compareAt: 159,
      description:
        'Soft, stretchable neck strips designed to create a hygienic barrier between cape and skin.',
      image:
        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
      badge: 'Best value',
      moq: 2,
      inStock: true,
      specs: {
        'Pack size': '100 strips',
        Material: 'Soft crepe paper',
        Colour: 'White',
      },
    },
    {
      id: 'razor-001',
      name: 'Single-Use Razor Cartridge Set',
      category: 'razors',
      brand: 'ProBarber',
      sku: 'SS-RAZ-001',
      pack: 'Pack of 10',
      price: 249,
      description:
        'Single-use cartridge set. Confirm handle and model compatibility before ordering.',
      image:
        'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=900&q=85',
      moq: 1,
      inStock: true,
      specs: {
        'Pack size': '10 cartridges',
        Compatibility: 'Must be confirmed against exact model',
        Use: 'Single use',
      },
    },
    {
      id: 'foil-001',
      name: 'Professional Hair Colouring Foil Roll',
      category: 'foils',
      brand: 'ColourCraft',
      sku: 'SS-FOI-001',
      pack: '1 roll',
      price: 399,
      description: 'Salon foil roll for highlighting and professional colour services.',
      image:
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
      badge: 'Salon essential',
      moq: 1,
      inStock: true,
      specs: {
        Format: 'Roll',
        Width: 'Confirm with supplier',
        Length: 'Confirm with supplier',
        Gauge: 'Salon standard',
      },
    },
    {
      id: 'foil-002',
      name: 'Pre-Cut Highlighting Foil Sheets',
      category: 'foils',
      brand: 'ColourCraft',
      sku: 'SS-FOI-002',
      pack: 'Pack of 500',
      price: 549,
      description:
        'Pre-cut foil sheets to help speed up highlighting and colouring workflows.',
      image:
        'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85',
      moq: 1,
      inStock: true,
      specs: {
        'Pack size': '500 sheets',
        Material: 'Aluminium foil',
        Dimensions: 'Standard pre-cut',
      },
    },
    {
      id: 'dev-001',
      name: '30 Volume Cream Developer',
      category: 'developer',
      brand: 'Professional brand to be confirmed',
      sku: 'SS-DEV-030',
      pack: 'Bottle size to be confirmed',
      price: 0,
      description:
        'Restricted listing placeholder. Product cannot be purchased until manufacturer, exact formulation, label, SDS, batch, expiry, storage and transport checks are approved.',
      image:
        'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
      badge: 'Compliance review',
      moq: 1,
      inStock: false,
      specs: {
        Strength: '30 volume (manufacturer claim to verify)',
        SDS: 'Required before listing',
        'Batch / expiry': 'Required',
        'Sale status': 'Disabled pending compliance review',
      },
    },
  ],
  blogs: [
    {
      id: 'blog-1',
      title: '5 Ways Busy Salons Cut Consumable Waste Without Lowering Hygiene',
      category: 'Operations',
      author: 'Eesha Malkari',
      date: '2026-12-10',
      readTime: '4 min read',
      excerpt:
        'Practical inventory habits that help salon owners save 12–18% monthly on capes, foils, and neck strips.',
      content:
        'Managing consumables well is one of the fastest ways to improve salon margins. Start by tracking weekly usage per chair instead of waiting for stockouts.\n\n1. Switch high-traffic cutting stations to disposable capes for quick turnaround.\n2. Keep neck strip dispensers mounted cleanly at eye level so staff never over-pull.\n3. Use pre-cut foil sheets for standard highlights to eliminate uneven tearing.\n4. Set automated reorder reminders when you hit 14 days of stock.\n5. Consolidate monthly orders to reduce delivery overhead and get bulk pricing.',
      image:
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
      published: true,
    },
    {
      id: 'blog-2',
      title: 'Why Compliance Documentation Matters for Salon Chemicals',
      category: 'Compliance',
      author: 'Rohan Mehta',
      date: '2026-12-02',
      readTime: '3 min read',
      excerpt:
        'Safety Data Sheets (SDS), batch tracking, and proper storage aren’t optional—here is what every salon should verify.',
      content:
        'When ordering professional-grade colour developers or peroxides, always verify manufacturer labeling, batch numbers, expiry dates, and Safety Data Sheets (SDS).\n\nAt SalonSupply, we keep chemical listings in compliance review until every document is verified. This protects both stylists and clients while ensuring reliable, consistent results on every colour service.',
      image:
        'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80',
      published: true,
    },
    {
      id: 'blog-3',
      title: 'SalonSupply Launches New Dynamic Admin CMS for Instant Updates',
      category: 'Company News',
      author: 'Yashaswini Pulla',
      date: '2026-11-22',
      readTime: '2 min read',
      excerpt:
        'Our operations and HR teams can now update products, blogs, careers, and client showcases live in seconds.',
      content:
        'We are excited to roll out our upgraded 10-page platform powered by an integrated Content Management System.\n\nWith role-based access for Super Admins, Content Editors, and HR Managers, every announcement, job opening, product spec, and FAQ stays fresh without waiting on developer deployments.',
      image:
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
      published: true,
    },
  ],
  careers: [
    {
      id: 'job-1',
      title: 'B2B Sales Executive',
      department: 'Sales',
      location: 'Jamnagar / Hybrid',
      type: 'Full-time',
      experience: '1–3 years',
      description:
        'Build relationships with salon owners, barbershops, and grooming academies across Gujarat.',
      requirements: 'Strong communication in Hindi, Gujarati & English; B2B field sales experience preferred.',
      active: true,
    },
    {
      id: 'job-2',
      title: 'Operations & Inventory Coordinator',
      department: 'Operations',
      location: 'Jamnagar',
      type: 'Full-time',
      experience: '1–2 years',
      description:
        'Manage daily SKU stock levels, vendor purchase orders, and timely dispatch tracking.',
      requirements: 'Familiarity with spreadsheets, inventory tools, and attention to detail.',
      active: true,
    },
    {
      id: 'job-3',
      title: 'Digital Marketing Intern',
      department: 'Marketing',
      location: 'Remote / Hybrid',
      type: 'Internship',
      experience: 'Fresher',
      description:
        'Support blog publishing, Instagram reels, client spotlights, and lead generation campaigns.',
      requirements: 'Basic design skills (Canva/Figma) and strong writing ability.',
      active: true,
    },
  ],
  applications: [
    {
      id: 'app-1',
      jobId: 'job-1',
      jobTitle: 'B2B Sales Executive',
      fullName: 'Karan Joshi',
      email: 'karan.joshi@example.com',
      phone: '+91 98250 11223',
      portfolioUrl: '',
      coverNote: '2 years of experience working with retail salon distributors in Rajkot & Jamnagar.',
      submittedAt: '2026-12-16',
      status: 'Shortlisted',
    },
  ],
  contact: {
    companyName: 'SalonSupply India',
    email: 'care@salonsupply.cv',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    address: 'Lodha Signet 1, Unit 815, Premier Colony Ground, Manpada, Kalyan, Thane – 421204',
    supportHours: 'Monday – Saturday, 9:30 AM – 7:00 PM IST',
    mapUrl: 'https://maps.google.com/?q=Jamnagar,Gujarat,India',
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com',
    },
  },
  enquiries: [
    {
      id: 'enq-1',
      fullName: 'Priya Shah',
      email: 'priya@luxeatelier.in',
      phone: '+91 98980 55443',
      company: 'Luxe Atelier Salon',
      subject: 'Monthly bulk pricing for 3 branches',
      message: 'We need monthly supply quotes for disposable capes, neck strips, and pre-cut foils.',
      submittedAt: '2026-12-17',
      status: 'New',
    },
  ],
  clients: [
    {
      id: 'cl-1',
      name: 'Crown & Blade Studio',
      type: 'Client',
      industry: 'Men’s Grooming Chain',
      website: 'https://example.com',
      logoUrl: '',
      description: 'Multi-branch barbering studio ordering monthly capes, strips, and razors.',
    },
    {
      id: 'cl-2',
      name: 'Luxe Atelier Salon',
      type: 'Client',
      industry: 'Unisex Luxury Salon',
      website: 'https://example.com',
      logoUrl: '',
      description: 'Partner salon specializing in colouring and bridal styling.',
    },
    {
      id: 'cl-3',
      name: 'ColourCraft India',
      type: 'Brand Alliance',
      industry: 'Colouring Supplies',
      website: 'https://example.com',
      logoUrl: '',
      description: 'Authorized foil rolls and pre-cut highlighting sheets alliance.',
    },
    {
      id: 'cl-4',
      name: 'ProBarber Essentials',
      type: 'Strategic Partner',
      industry: 'Barber Consumables',
      website: 'https://example.com',
      logoUrl: '',
      description: 'Supply partner for hygienic neck strips and single-use grooming items.',
    },
  ],
  testimonials: [
    {
      id: 'ts-1',
      name: 'Mehul Parmar',
      role: 'Owner',
      company: 'Crown & Blade Studio',
      rating: 5,
      quote:
        'Switching to SalonSupply saved us hours every month. Pricing is transparent, stock arrives on time, and the quality of disposable capes is consistently great.',
      featured: true,
      date: '2026-11-28',
    },
    {
      id: 'ts-2',
      name: 'Priya Shah',
      role: 'Creative Director',
      company: 'Luxe Atelier Salon',
      rating: 5,
      quote:
        'The pre-cut highlighting foils cut our prep time noticeably. Their support team responds on WhatsApp within minutes whenever we need a quick restock.',
      featured: true,
      date: '2026-11-15',
    },
    {
      id: 'ts-3',
      name: 'Imran Shaikh',
      role: 'Branch Manager',
      company: 'Urban Trim Barbershop',
      rating: 4,
      quote:
        'Very reliable neck strips and clear GST invoicing. Knowing exactly what is in stock and what is under compliance review builds real trust.',
      featured: false,
      date: '2026-10-30',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'Ordering',
      question: 'What is the Minimum Order Quantity (MOQ)?',
      answer:
        'MOQ varies by product and is clearly listed on each product card (for example, 1 pack for disposable capes and 2 packs for neck strips).',
    },
    {
      id: 'faq-2',
      category: 'Pricing & Billing',
      question: 'Do you provide GST invoices for B2B orders?',
      answer:
        'Yes. Every confirmed wholesale order includes a proper GST-compliant invoice for your business records.',
    },
    {
      id: 'faq-3',
      category: 'Shipping',
      question: 'How fast do you dispatch orders?',
      answer:
        'In-stock consumable orders are typically dispatched within 24–48 business hours with tracking details shared via email or WhatsApp.',
    },
    {
      id: 'faq-4',
      category: 'Compliance',
      question: 'Why are some chemical products marked as Compliance Review?',
      answer:
        'We do not enable sales for developer peroxides or chemical items until manufacturer labeling, Safety Data Sheets (SDS), batch, and expiry details are verified.',
    },
    {
      id: 'faq-5',
      category: 'Partnerships',
      question: 'Can multi-branch salons request custom monthly pricing?',
      answer:
        'Absolutely. Use the Contact Us page to submit your monthly requirement and our sales team will share tailored volume pricing.',
    },
  ],
  legal: {
    lastUpdated: 'December 19, 2026',
    privacyPolicy:
      'SalonSupply respects your privacy. We collect only the contact details, business information, and application data you voluntarily submit through our enquiry, career, and order forms.\n\nWe use this information solely to respond to requests, fulfill orders, review job applications, and improve our services. We never sell personal data to third parties.\n\nYou may request correction or deletion of your submitted information at any time by emailing care@salonsupply.cv.',
    termsOfService:
      'By accessing this website, you agree to use it for lawful business and informational purposes. Product pricing, availability, and minimum order quantities (MOQs) are subject to update through our CMS.\n\nProducts labeled under "Compliance review" are informational placeholders and are not available for sale until regulatory and safety documentation is approved.\n\nAll quotes, bulk agreements, and invoices are finalized upon written confirmation from SalonSupply.',
    cookiePolicy:
      'This website uses essential browser storage (such as localStorage) to remember your session preferences, cart/UI state, and live CMS preview updates. We do not use intrusive third-party advertising trackers.',
    shippingRefundPolicy:
      'Orders are dispatched within 24–48 business hours for in-stock items. Damaged or incorrect items reported within 48 hours of delivery qualify for priority replacement or credit note.',
  },
  media: [
    {
      id: 'med-1',
      title: 'Salon Interior Hero Banner',
      type: 'Banner',
      url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85',
      alt: 'Modern salon interior',
      addedAt: '2026-12-01',
    },
    {
      id: 'med-2',
      title: 'Cutting Cape Station',
      type: 'Image',
      url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
      alt: 'Salon cutting station',
      addedAt: '2026-12-05',
    },
    {
      id: 'med-3',
      title: 'Colouring Foil Close-Up',
      type: 'Image',
      url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
      alt: 'Hair colouring foils',
      addedAt: '2026-12-08',
    },
  ],
  adminUsers: [
    {
      id: 'adm-1',
      name: 'Rohan Mehta',
      email: 'admin@salonsupply.in',
      role: 'super_admin',
      department: 'Management',
    },
    {
      id: 'adm-2',
      name: 'Eesha Malkari',
      email: 'editor@salonsupply.in',
      role: 'content_editor',
      department: 'Marketing & Content',
    },
    {
      id: 'adm-3',
      name: 'Sneha Kulkarni',
      email: 'hr@salonsupply.in',
      role: 'hr_manager',
      department: 'Human Resources',
    },
  ],
}

// Mock content enrichment (Jamnagar / Gujarat salon trade seed)
export const MOCK_SEED_VERSION = 'v9-team-bios-2026-12'
