'use client'

import { useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import SectionTitle from '@/app/components/ui/SectionTitle'
import Card from '@/app/components/ui/Card'
import Button from '@/app/components/ui/Button'
import Modal from '@/app/components/ui/Modal'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import { SERVICES } from '@/app/lib/constants'
import { 
  Square, 
  Bus, 
  Monitor, 
  Plane, 
  ArrowRight,
  CheckCircle,
  ShoppingCart
} from 'lucide-react'

const serviceIcons = {
  billboard: Square,
  bus: Bus,
  digital: Monitor,
  wall: Square,
  airport: Plane,
  mall: ShoppingCart
}

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openServiceModal = (service: typeof SERVICES[0]) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedService(null)
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedWrapper animation="fadeInUp">
          <SectionTitle
            title="Our Advertising Services"
            subtitle="Comprehensive Outdoor Solutions"
            align="center"
            className="mb-16"
          />
        </AnimatedWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = serviceIcons[service.icon as keyof typeof serviceIcons] || Square
            
            return (
              <AnimatedWrapper
                key={service.id}
                animation="fadeInUp"
                delay={index * 100}
              >
                <Card 
                  className="h-full hover-lift p-6 group cursor-pointer" 
                  hoverEffect
                  role="button"
                  tabIndex={0}
                  onClick={() => openServiceModal(service)}
                  onKeyPress={(e: KeyboardEvent<HTMLDivElement>) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      openServiceModal(service)
                    }
                  }}
                  aria-label={`Learn more about ${service.title}`}
                >
                  <div className="h-full flex flex-col">
                    <div className="mb-6">
                      <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                        <IconComponent className="w-8 h-8 text-primary-600" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 flex-grow">
                      {service.description}
                    </p>

                    <ul className="mb-6 space-y-2">
                      {service.features.slice(0, 2).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                      {service.features.length > 2 && (
                        <li className="text-sm text-primary-600 font-medium">
                          +{service.features.length - 2} more features
                        </li>
                      )}
                    </ul>

                    <div className="mt-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300"
                        onClick={(e: MouseEvent<HTMLButtonElement>) => {
                          e.stopPropagation()
                          openServiceModal(service)
                        }}
                        aria-label={`View details for ${service.title}`}
                      >
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </AnimatedWrapper>
            )
          })}
        </div>

        <AnimatedWrapper animation="fadeInUp" delay={300}>
          <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Advertising?</h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Get in touch with our team to discuss how our outdoor advertising solutions 
              can maximize your brand's visibility and impact.
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={scrollToContact}
              aria-label="Get in touch with our team"
            >
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </AnimatedWrapper>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={selectedService?.title}
          size="lg"
        >
          {selectedService && (
            <div className="space-y-6">
              <div className="flex items-center justify-center w-20 h-20 bg-primary-100 rounded-xl mx-auto">
                {(() => {
                  const IconComponent = serviceIcons[selectedService.icon as keyof typeof serviceIcons] || Square
                  return <IconComponent className="w-10 h-10 text-primary-600" aria-hidden="true" />
                })()}
              </div>

              <p className="text-gray-600 text-center text-lg">
                {selectedService.description}
              </p>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
                <ul className="space-y-3">
                  {selectedService.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Why Choose This Service?</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• High visibility and reach to target audiences</li>
                  <li>• Cost-effective advertising solution</li>
                  <li>• 24/7 brand exposure</li>
                  <li>• Professional installation and maintenance</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-gray-700 mb-4">
                  Interested in {selectedService.title}? Contact us for a custom quote.
                </p>
                <Button
                  onClick={() => {
                    closeModal()
                    scrollToContact()
                  }}
                  aria-label={`Contact us about ${selectedService.title}`}
                >
                  Request a Quote
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  )
}