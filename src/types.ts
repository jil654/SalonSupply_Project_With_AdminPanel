export type AdminRole = 'super_admin' | 'content_editor' | 'hr_manager'

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/blog'
  | '/careers'
  | '/contact'
  | '/clients'
  | '/testimonials'
  | '/faqs'
  | '/legal'
  | '/admin'

export interface Product {
  id: string
  name: string
  category: string
  brand: string
  sku: string
  pack: string
  price: number
  compareAt?: number
  description: string
  image: string
  badge?: string
  moq: number
  inStock: boolean
  specs: Record<string, string>
}

export interface Category {
  id: string
  name: string
  short: string
  icon: string
}

export interface USPItem {
  id: string
  title: string
  description: string
  icon: string
}

export interface StatItem {
  id: string
  value: string
  label: string
}

export interface HomeContent {
  heroEyebrow: string
  heroTitle: string
  heroSubtitle: string
  heroPrimaryCta: string
  heroSecondaryCta: string
  heroBannerUrl: string
  introVideoUrl: string
  visionTitle: string
  visionText: string
  usps: USPItem[]
  stats: StatItem[]
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export interface Milestone {
  id: string
  year: string
  title: string
  description: string
}

export interface AboutContent {
  eyebrow: string
  title: string
  summary: string
  mission: string
  vision: string
  story: string
  bannerUrl: string
  values: { id: string; title: string; description: string }[]
  certifications?: string[]
  futureGoals?: string[]
  achievements: string[]
  team: TeamMember[]
  journey: Milestone[]
}

export interface BlogPost {
  id: string
  title: string
  category: string
  author: string
  date: string
  readTime: string
  excerpt: string
  content: string
  image: string
  published: boolean
}

export interface JobOpening {
  id: string
  title: string
  department: string
  location: string
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract'
  experience: string
  description: string
  requirements: string
  active: boolean
}

export interface JobApplication {
  id: string
  jobId: string
  jobTitle: string
  fullName: string
  email: string
  phone: string
  portfolioUrl: string
  coverNote: string
  submittedAt: string
  status: 'New' | 'Shortlisted' | 'Interview' | 'Hired' | 'Rejected'
}

export interface ContactInfo {
  companyName: string
  email: string
  phone: string
  whatsapp: string
  address: string
  supportHours: string
  mapUrl: string
  socialLinks: {
    instagram: string
    linkedin: string
    youtube: string
  }
}

export interface ContactEnquiry {
  id: string
  fullName: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  submittedAt: string
  status: 'New' | 'In Progress' | 'Resolved'
}

export interface ClientPartner {
  id: string
  name: string
  type: 'Client' | 'Strategic Partner' | 'Brand Alliance'
  industry: string
  website: string
  logoUrl: string
  description: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  rating: number
  quote: string
  featured: boolean
  date: string
}

export interface FAQItem {
  id: string
  category: string
  question: string
  answer: string
}

export interface LegalContent {
  lastUpdated: string
  privacyPolicy: string
  termsOfService: string
  cookiePolicy: string
  shippingRefundPolicy: string
}

export interface MediaAsset {
  id: string
  title: string
  type: 'Image' | 'Banner' | 'Video'
  url: string
  alt: string
  addedAt: string
}

export interface AdminUser {
  id: string
  name: string
  email: string
  role: AdminRole
  department: string
}

export interface CMSData {
  home: HomeContent
  about: AboutContent
  categories: Category[]
  products: Product[]
  blogs: BlogPost[]
  careers: JobOpening[]
  applications: JobApplication[]
  contact: ContactInfo
  enquiries: ContactEnquiry[]
  clients: ClientPartner[]
  testimonials: Testimonial[]
  faqs: FAQItem[]
  legal: LegalContent
  media: MediaAsset[]
  adminUsers: AdminUser[]
}
