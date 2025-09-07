'use client'

import { useState } from 'react'
import SectionTitle from '@/app/components/ui/SectionTitle'
import Card from '@/app/components/ui/Card'
import Button from '@/app/components/ui/Button'
import Modal from '@/app/components/ui/Modal'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import { PORTFOLIO_ITEMS } from '@/app/lib/constants'
import { MapPin, Users, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function PortfolioSection() {
  const [selectedItem, setSelectedItem] = useState<typeof PORTFOLIO_ITEMS[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  const categories = ['all', ...new Set(PORTFOLIO_ITEMS.map(item => item.category))]

  const filteredItems = activeFilter === 'all' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter)

  const openModal = (item: typeof PORTFOLIO_ITEMS[0]) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
  }

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedWrapper animation="fadeInUp">
          <SectionTitle
            title="Our Portfolio"
            subtitle="Successful Campaigns"
            align="center"
            className="mb-16"
          />
        </AnimatedWrapper>

        {/* Filter Buttons */}
        <AnimatedWrapper animation="fadeInUp" delay={100}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </AnimatedWrapper>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <AnimatedWrapper
              key={item.id}
              animation="fadeInUp"
              delay={index * 100}
            >
              <Card className="overflow-hidden hover-lift group" hoverEffect>
                <div className="relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                    <button
                      onClick={() => openModal(item)}
                      className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-primary-600 px-4 py-2 rounded-full font-semibold"
                      aria-label={`View details of ${item.title}`}
                    >
                      View Project
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-sm text-primary-600 font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {item.location}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {item.client}
                    </span>
                  </div>
                </div>
              </Card>
            </AnimatedWrapper>
          ))}
        </div>

        {/* CTA */}
        <AnimatedWrapper animation="fadeInUp" delay={200}>
          <div className="text-center mt-16">
            <Button
              size="lg"
              onClick={() => {
                // Navigate to full portfolio page
                window.location.href = '/portfolio'
              }}
            >
              View Full Portfolio
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </AnimatedWrapper>

        {/* Project Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={selectedItem?.title}
          size="xl"
        >
          {selectedItem && (
            <div className="space-y-6">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                width={600}
                height={400}
                className="w-full h-64 object-cover rounded-lg"
              />
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <strong className="text-gray-700">Client:</strong>
                  <p className="text-gray-600">{selectedItem.client}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <strong className="text-gray-700">Location:</strong>
                  <p className="text-gray-600">{selectedItem.location}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <strong className="text-gray-700">Category:</strong>
                  <p className="text-gray-600">{selectedItem.category}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <strong className="text-gray-700">Duration:</strong>
                  <p className="text-gray-600">6 Months</p>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h4>
                <p className="text-gray-600 leading-relaxed">
                  {selectedItem.description} This campaign successfully increased brand awareness 
                  by 45% and generated over 500 qualified leads. The strategic placement ensured 
                  maximum visibility during peak traffic hours.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Results Achieved</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• 45% increase in brand awareness</li>
                  <li>• 500+ qualified leads generated</li>
                  <li>• 30% higher engagement than industry average</li>
                  <li>• 95% positive customer feedback</li>
                </ul>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  )
}