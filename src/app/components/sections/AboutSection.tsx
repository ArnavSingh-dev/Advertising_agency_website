'use client'

import SectionTitle from '@/app/components/ui/SectionTitle'
import Card from '@/app/components/ui/Card'
import Button from '@/app/components/ui/Button'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import { TEAM_MEMBERS } from '@/app/lib/constants'
import { 
  Award, 
  Users, 
  Target, 
  Globe,
  ArrowRight,
} from 'lucide-react'
import Image from 'next/image'

export default function AboutSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedWrapper animation="fadeInUp">
          <SectionTitle
            title="About Ranjeet Outdoor Advertising"
            subtitle="Our Story"
            align="center"
            className="mb-16"
          />
        </AnimatedWrapper>

        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <AnimatedWrapper animation="slideInLeft">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Leading Outdoor Advertising Agency Since 2010
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Ranjeet Outdoor Advertising has been at the forefront of the outdoor 
                  advertising industry for over a decade. We started with a simple vision: 
                  to transform urban landscapes into engaging brand experiences.
                </p>
                <p>
                  Today, we're proud to be one of the most trusted outdoor advertising 
                  partners, serving clients across multiple cities with innovative 
                  solutions and strategic placements.
                </p>
                <p>
                  Our team of experienced professionals combines creative excellence 
                  with technical expertise to deliver campaigns that drive results 
                  and maximize ROI for our clients.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                {[
                  { icon: Award, number: '13+', label: 'Years Experience' },
                  { icon: Users, number: '1000+', label: 'Happy Clients' },
                  { icon: Target, number: '500+', label: 'Campaigns' },
                  { icon: Globe, number: '15+', label: 'Cities Covered' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <stat.icon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedWrapper>

          <AnimatedWrapper animation="slideInRight">
            <div className="relative">
              <Image
                src="/images/about-team.jpg"
                alt="Our Team"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm">Client Satisfaction Rate</div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>

        {/* Values */}
        <AnimatedWrapper animation="fadeInUp">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Innovation',
                  description: 'We embrace cutting-edge technology and creative solutions to stay ahead of industry trends.',
                  icon: '🚀'
                },
                {
                  title: 'Excellence',
                  description: 'We strive for perfection in every campaign, ensuring the highest quality standards.',
                  icon: '⭐'
                },
                {
                  title: 'Integrity',
                  description: 'We build trust through transparency, honesty, and ethical business practices.',
                  icon: '🤝'
                }
              ].map((value, index) => (
                <Card key={index} className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-4">{value.icon}</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedWrapper>

        {/* Team */}
        <AnimatedWrapper animation="fadeInUp">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Meet Our Leadership</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TEAM_MEMBERS.slice(0, 4).map((member) => (
                <Card key={member.id} className="text-center p-6 hover-lift">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={120}
                    height={120}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="text-lg font-semibold text-gray-900">{member.name}</h4>
                  <p className="text-primary-600 mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.bio.slice(0, 100)}...</p>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedWrapper>

        {/* CTA */}
        <AnimatedWrapper animation="fadeInUp">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Work With Us?</h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have transformed their brand 
              visibility with our outdoor advertising solutions.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={scrollToContact}
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  )
}