'use client'

import { useState, useEffect } from 'react'
import Button from '@/app/components/ui/Button'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import { Play, ArrowRight, CheckCircle } from 'lucide-react'

export default function HeroSection() {
  const [currentText, setCurrentText] = useState(0)
  const texts = ['Billboards', 'Transit Ads', 'Digital Signage', 'Wall Branding']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [texts.length])

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services')
    servicesSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/80"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <AnimatedWrapper animation="fadeInUp" delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Transform Your Brand with{' '}
                <span className="text-secondary-500">Powerful</span>{' '}
                Outdoor Advertising
              </h1>
            </AnimatedWrapper>

            <AnimatedWrapper animation="fadeInUp" delay={400}>
              <p className="text-xl text-gray-200 mb-8 max-w-2xl">
                Premier outdoor advertising solutions that maximize your brand's visibility 
                and impact across multiple cities with strategic placements and innovative technology.
              </p>
            </AnimatedWrapper>

            <AnimatedWrapper animation="fadeInUp" delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="group"
                >
                  Get Started
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={scrollToServices}
                  className="text-white border-white hover:bg-white hover:text-primary-900"
                >
                  Our Services
                </Button>
              </div>
            </AnimatedWrapper>

            <AnimatedWrapper animation="fadeInUp" delay={800}>
              <div className="flex items-center justify-center lg:justify-start space-x-8 text-white">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-secondary-500">500+</div>
                  <div className="text-sm">Premium Locations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-secondary-500">15+</div>
                  <div className="text-sm">Cities Covered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-secondary-500">1000+</div>
                  <div className="text-sm">Happy Clients</div>
                </div>
              </div>
            </AnimatedWrapper>
          </div>

          {/* Right Content */}
          <div className="relative">
            <AnimatedWrapper animation="slideInRight" delay={400}>
              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Why Choose Us?
                </h3>
                <div className="space-y-4">
                  {[
                    'Strategic high-traffic locations',
                    '24/7 brand visibility',
                    'Advanced digital technology',
                    'Professional installation & maintenance',
                    'Comprehensive performance analytics',
                    'Customized advertising solutions'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Animated Text */}
                <div className="mt-6 p-4 bg-primary-50 rounded-lg text-center">
                  <div className="text-primary-600 font-semibold">
                    Expert in{' '}
                    <span className="text-secondary-600 font-bold">
                      {texts[currentText]}
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedWrapper>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary-500 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-500 rounded-full opacity-20 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  )
}