export const metadata = {
  title: 'Our Services | Ranjeet Outdoor Advertising',
  description: 'Comprehensive outdoor advertising services including billboards, transit ads, digital signage, wall branding, airport advertising, and mall advertising.',
  keywords: 'outdoor advertising services, billboard ads, transit advertising, digital signage, wall branding, airport ads, mall advertising',
  openGraph: {
    title: 'Our Advertising Services | Ranjeet Outdoor',
    description: 'Professional outdoor advertising solutions for maximum brand visibility and impact',
  },
} as const

import Header from '@/app/components/sections/PageHeader'
import ServicesSection from '@/app/components/sections/ServicesSection'

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <Header
        title="Our Advertising Services"
        subtitle="Comprehensive Outdoor Solutions"
        description="We offer a complete range of outdoor advertising services designed to maximize your brand's visibility and impact. From traditional billboards to cutting-edge digital solutions, we have the expertise to deliver results."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        bgImage="/images/services-hero.jpg"
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Introduction Section */}
        <section className="text-center mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our Outdoor Advertising Services?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              With over a decade of experience in the outdoor advertising industry, 
              we combine strategic planning, premium locations, and innovative 
              technology to deliver exceptional results for our clients.
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {[
                { number: '500+', label: 'Premium Locations' },
                { number: '1000+', label: 'Happy Clients' },
                { number: '15+', label: 'Cities Covered' },
                { number: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid (via existing section with modal + CTA) */}
        <section className="mb-20">
          <ServicesSection />
        </section>

        {/* Process Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We follow a structured approach to ensure your advertising campaign 
              delivers maximum impact and return on investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'We understand your brand goals and target audience',
                icon: '💬'
              },
              {
                step: '02',
                title: 'Strategy',
                description: 'We develop a customized advertising plan',
                icon: '📊'
              },
              {
                step: '03',
                title: 'Execution',
                description: 'Professional installation and deployment',
                icon: '🛠️'
              },
              {
                step: '04',
                title: 'Analysis',
                description: 'Comprehensive performance reporting',
                icon: '📈'
              }
            ].map((process, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md hover-lift">
                <div className="text-2xl mb-4">{process.icon}</div>
                <div className="text-sm text-primary-600 font-semibold mb-2">{process.step}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section className="mb-20">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Advanced Technology</h2>
                <p className="text-primary-100 mb-6">
                  We leverage cutting-edge technology including digital displays, 
                  real-time analytics, and remote management systems to ensure 
                  your advertising campaigns are effective and efficient.
                </p>
                <ul className="space-y-3">
                  {[
                    'High-resolution digital displays',
                    'Real-time performance analytics',
                    'Remote content management',
                    'Interactive advertising solutions',
                    'Environmental monitoring systems'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center">
                <div className="bg-white/10 rounded-xl p-6 inline-block">
                  <div className="text-4xl mb-4">📱</div>
                  <p className="text-sm">Smart Advertising Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}