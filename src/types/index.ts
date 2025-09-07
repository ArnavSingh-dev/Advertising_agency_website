import { LucideIcon } from 'lucide-react'
import { Variants } from 'framer-motion'

// Service types
export interface Service {
  id: number
  title: string
  description: string
  icon: string
  features: string[]
  priceRange?: {
    min: number
    max: number
    currency: string
  }
  duration?: string
  coverage?: string[]
}

export interface ServiceCategory {
  id: number
  name: string
  description: string
  services: Service[]
  icon: LucideIcon
}

// Portfolio types
export interface PortfolioItem {
  id: number
  title: string
  category: string
  image: string
  images?: string[]
  description: string
  client: string
  location: string
  duration?: string
  results?: {
    metric: string
    value: string | number
    improvement?: string
  }[]
  technologies?: string[]
  featured?: boolean
}

export interface PortfolioCategory {
  id: number
  name: string
  count: number
  description?: string
}

// Team types
export interface TeamMember {
  id: number
  name: string
  position: string
  bio: string
  image: string
  social?: {
    linkedin?: string
    twitter?: string
    email?: string
  }
  skills?: string[]
  experience?: number
}

export interface Department {
  id: number
  name: string
  description: string
  members: TeamMember[]
}

// Navigation types
export interface NavItem {
  label: string
  href: string
  icon?: LucideIcon
  children?: NavItem[]
  external?: boolean
}

export interface FooterSection {
  title: string
  links: NavItem[]
}

// Client types
export interface Client {
  id: number
  name: string
  logo: string
  website: string
  industry?: string
  since?: number
  projects?: number
}

export interface Testimonial {
  id: number
  client: string
  position: string
  company: string
  image: string
  content: string
  rating: number
  project?: string
  date: string
}

// Contact types
export interface ContactInfo {
  phone: string[]
  email: string[]
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
    mapUrl?: string
  }
  social: {
    platform: string
    url: string
    icon: LucideIcon
  }[]
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  company?: string
  service?: string
  budget?: string
  message: string
  agreeToTerms: boolean
}

// Blog types
export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  authorImage: string
  publishedAt: string
  image: string
  tags: string[]
  category: string
  readTime: number
  slug: string
  featured?: boolean
}

export interface BlogCategory {
  id: number
  name: string
  slug: string
  count: number
  description?: string
}

// Project types
export interface Project {
  id: number
  title: string
  client: string
  category: string
  status: 'completed' | 'ongoing' | 'upcoming'
  startDate: string
  endDate?: string
  budget: number
  teamSize: number
  technologies: string[]
  description: string
  images: string[]
  results?: {
    title: string
    value: string | number
  }[]
}

// Animation types
export interface AnimationConfig {
  variants: Variants
  initial: string
  animate: string
  exit?: string
  transition?: {
    duration?: number
    ease?: number[] | string
    delay?: number
  }
}

export interface ScrollAnimation {
  threshold?: number
  triggerOnce?: boolean
  rootMargin?: string
}

// UI Component types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export interface CardProps {
  children: React.ReactNode
  className?: string
  hoverEffect?: boolean
  border?: boolean
  shadow?: 'sm' | 'md' | 'lg' | 'xl' | 'none'
  padding?: 'sm' | 'md' | 'lg' | 'none'
}

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  showCloseButton?: boolean
}

// Form types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'checkbox'
  placeholder?: string
  required?: boolean
  validation?: {
    pattern?: RegExp
    minLength?: number
    maxLength?: number
    message?: string
  }
  options?: { value: string; label: string }[]
}

export interface FormState {
  values: Record<string, any>
  errors: Record<string, string>
  touched: Record<string, boolean>
  submitting: boolean
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  statusCode: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Settings types
export interface SiteSettings {
  siteName: string
  description: string
  keywords: string[]
  author: string
  url: string
  logo: string
  favicon: string
  social: {
    facebook?: string
    twitter?: string
    instagram?: string
    linkedin?: string
    youtube?: string
  }
  contact: ContactInfo
  seo: {
    titleTemplate: string
    defaultDescription: string
    defaultImage: string
  }
}

// Utility types
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>

export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = {
  [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>
}[Keys]

export type ValueOf<T> = T[keyof T]

// Event types
export interface AnalyticsEvent {
  category: string
  action: string
  label?: string
  value?: number
}

export interface FormSubmissionEvent {
  formName: string
  data: Record<string, any>
  timestamp: Date
  success: boolean
}

// Export all types
export * from './service'
export * from './portfolio'
export * from './team'
export * from './navigation'
export * from './client'
export * from './contact'
export * from './blog'
export * from './project'
export * from './animation'
export * from './ui'
export * from './form'
export * from './api'
export * from './settings'