'use client'

import { useEffect, useState } from 'react'
import HeroSection from '@/app/components/sections/HeroSection'
import ServicesSection from '@/app/components/sections/ServicesSection'
import PortfolioSection from '@/app/components/sections/PortfolioSection'
import AboutSection from '@/app/components/sections/AboutSection'
import ContactSection from '@/app/components/sections/ContactSection'
import ClientsSection from '@/app/components/sections/ClientsSection'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-primary-900 animate-pulse-slow">
            Ranjeet Outdoor Advertising
          </h2>
          <p className="text-primary-700 mt-2">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden">
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <AboutSection />
      <ClientsSection />
      <ContactSection />
    </div>
  )
}