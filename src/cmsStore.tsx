import React, { createContext, useContext, useEffect, useState } from 'react'
import { initialCMSData } from './cmsData'
import { AdminRole, CMSData } from './types'

const STORAGE_KEY = 'salonsupply_cms_v9'
const ROLE_KEY = 'salonsupply_admin_role_v1'

export const ROLE_PERMISSIONS: Record<
  AdminRole,
  { label: string; description: string; tabs: string[] }
> = {
  super_admin: {
    label: 'Super Admin',
    description: 'Full access to all 10 pages, media, forms, RBAC roles, backups & resets.',
    tabs: [
      'dashboard',
      'home',
      'about',
      'products',
      'blog',
      'careers',
      'contact',
      'clients',
      'testimonials',
      'faqs',
      'legal',
      'media',
      'roles',
    ],
  },
  content_editor: {
    label: 'Content Editor',
    description: 'Manage Home, About, Products, Blog, Clients, Testimonials, FAQs, Legal & Media.',
    tabs: [
      'dashboard',
      'home',
      'about',
      'products',
      'blog',
      'clients',
      'testimonials',
      'faqs',
      'legal',
      'media',
    ],
  },
  hr_manager: {
    label: 'HR Manager',
    description: 'Manage Career Openings, Job Applications & view Contact Enquiries.',
    tabs: ['dashboard', 'careers', 'contact'],
  },
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function isValidUrl(url: string): boolean {
  if (!url.trim()) return true
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim()
}

interface CMSContextValue {
  data: CMSData
  setData: React.Dispatch<React.SetStateAction<CMSData>>
  updateData: (updater: (prev: CMSData) => CMSData) => void
  resetData: () => void
  activeRole: AdminRole
  setActiveRole: (role: AdminRole) => void
  canAccessTab: (tab: string) => boolean
}

const CMSContext = createContext<CMSContextValue | null>(null)


function withMockDefaults(parsed: Partial<CMSData>): CMSData {
  const merged: CMSData = { ...initialCMSData, ...parsed }
  if (!merged.enquiries || merged.enquiries.length === 0) {
    merged.enquiries = [
      {
        id: 'enq-mock-1',
        fullName: 'Rohan Patel',
        email: 'rohan@velvetscissor.in',
        phone: '+91 98250 11223',
        company: 'Velvet Scissor Studio, Jamnagar',
        subject: 'Bulk Cape & Foil Order',
        message: 'Looking for wholesale pricing on 50 reusable capes and 20 salon foil rolls.',
        submittedAt: '2026-12-18',
        status: 'New',
      },
      {
        id: 'enq-mock-2',
        fullName: 'Neha Shah',
        email: 'neha@aurahairbar.in',
        phone: '+91 98980 44556',
        company: 'Aura Hair Bar, Rajkot',
        subject: 'New Branch Fit-Out',
        message: 'Need workstation trolleys, shears, and sanitizer refills before Jan 10.',
        submittedAt: '2026-12-17',
        status: 'In Progress',
      },
    ]
  }
  if (!merged.applications || merged.applications.length === 0) {
    merged.applications = [
      {
        id: 'app-mock-1',
        jobId: 'job-1',
        jobTitle: 'Inventory & Dispatch Coordinator',
        fullName: 'Karan Mehta',
        email: 'karan.mehta@example.com',
        phone: '+91 97270 33441',
        portfolioUrl: 'https://linkedin.com',
        coverNote: '2 years experience in B2B warehouse dispatch and stock reconciliation.',
        submittedAt: '2026-12-16',
        status: 'Shortlisted',
      },
    ]
  }
  return merged
}

function loadInitialData(): CMSData {
  try {
    localStorage.removeItem('salonsupply_cms_v1')
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CMSData>
      return withMockDefaults(parsed)
    }
  } catch {
    // ignore storage errors
  }
  return initialCMSData
}

function loadInitialRole(): AdminRole {
  try {
    const raw = localStorage.getItem(ROLE_KEY)
    if (raw === 'super_admin' || raw === 'content_editor' || raw === 'hr_manager') {
      return raw
    }
  } catch {
    // ignore
  }
  return 'super_admin'
}

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CMSData>(loadInitialData)
  const [activeRole, setActiveRoleState] = useState<AdminRole>(loadInitialRole)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // ignore quota errors
    }
  }, [data])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setData({ ...initialCMSData, ...JSON.parse(e.newValue) })
        } catch {
          // ignore
        }
      }
      if (e.key === ROLE_KEY && e.newValue) {
        if (
          e.newValue === 'super_admin' ||
          e.newValue === 'content_editor' ||
          e.newValue === 'hr_manager'
        ) {
          setActiveRoleState(e.newValue)
        }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const updateData = (updater: (prev: CMSData) => CMSData) => {
    setData((prev) => updater(prev))
  }

  const resetData = () => {
    setData(initialCMSData)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCMSData))
    } catch {
      // ignore
    }
  }

  const setActiveRole = (role: AdminRole) => {
    setActiveRoleState(role)
    try {
      localStorage.setItem(ROLE_KEY, role)
    } catch {
      // ignore
    }
  }

  const canAccessTab = (tab: string) => ROLE_PERMISSIONS[activeRole].tabs.includes(tab)

  return (
    <CMSContext.Provider
      value={{
        data,
        setData,
        updateData,
        resetData,
        activeRole,
        setActiveRole,
        canAccessTab,
      }}
    >
      {children}
    </CMSContext.Provider>
  )
}

export function useCMS() {
  const ctx = useContext(CMSContext)
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider')
  return ctx
}
