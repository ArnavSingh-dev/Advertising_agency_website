'use client'

import SectionTitle from '@/app/components/ui/SectionTitle'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import { CLIENTS } from '@/app/lib/constants'
import Image from 'next/image'

export default function ClientsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedWrapper animation="fadeInUp">
          <SectionTitle
            title="Our Valued Clients"
            subtitle="Trusted By"
            align="center"
            className="mb-16"
          />
        </AnimatedWrapper>

        {/* Clients Grid */}
        <AnimatedWrapper animation="fadeInUp" delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {CLIENTS.map((client, index) => (
              <div
                key={client.id}
                className="flex items-center justify-center p-6 bg-white rounded-xl shadow-sm hover-lift transition-all duration-300"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={120}
                  height={60}
                  className="w-full h-12 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </AnimatedWrapper>

        {/* Testimonials */}
        <AnimatedWrapper animation="fadeInUp" delay={200} className="mt-20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">What Our Clients Say</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "Ranjeet Outdoor transformed our brand visibility. Their strategic placements and professional service exceeded our expectations.",
                  author: "Rajesh Sharma",
                  company: "Marketing Director, Urban Retail",
                  rating: 5
                },
                {
                  quote: "The digital billboard campaign delivered exceptional results. We saw a 40% increase in foot traffic to our stores.",
                  author: "Priya Patel",
                  company: "CEO, Fashion Hub",
                  rating: 5
                },
                {
                  quote: "Professional team, excellent service. Their airport advertising campaign helped us reach our target audience effectively.",
                  author: "Amit Verma",
                  company: "Brand Manager, Tech Solutions",
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedWrapper>

        {/* CTA */}
        <AnimatedWrapper animation="fadeInUp" delay={300} className="mt-16">
          <div className="text-center">
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Join Our Growing List of Happy Clients</h3>
              <p className="text-primary-100 mb-6">
                Experience the difference that professional outdoor advertising can make for your brand.
              </p>
              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact')
                  contactSection?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="bg-secondary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary-700 transition-colors"
              >
                Become Our Client
              </button>
            </div>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  )
}