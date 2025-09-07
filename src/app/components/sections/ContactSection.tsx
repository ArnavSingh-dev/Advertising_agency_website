'use client'

import { useState } from 'react'
import SectionTitle from '@/app/components/ui/SectionTitle'
import Card from '@/app/components/ui/Card'
import Button from '@/app/components/ui/Button'
import AnimatedWrapper from '@/app/components/ui/AnimatedWrapper'
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    MessageCircle
} from 'lucide-react'

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false)
            alert('Thank you for your message! We will get back to you soon.')
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                service: '',
                message: ''
            })
        }, 2000)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <AnimatedWrapper animation="fadeInUp">
                    <SectionTitle
                        title="Get In Touch"
                        subtitle="Contact Us"
                        align="center"
                        className="mb-16"
                    />
                </AnimatedWrapper>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Information */}
                    <AnimatedWrapper animation="slideInLeft" className="lg:col-span-1">
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Phone</h4>
                                    <p className="text-gray-600">+91 9876543210</p>
                                    <p className="text-gray-600">+91 9123456789</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Email</h4>
                                    <p className="text-gray-600">info@ranjeetoutdoor.com</p>
                                    <p className="text-gray-600">sales@ranjeetoutdoor.com</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Address</h4>
                                    <p className="text-gray-600">
                                        123 Advertising Street<br />
                                        Media District, Mumbai<br />
                                        Maharashtra 400001
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Business Hours</h4>
                                    <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM</p>
                                    <p className="text-gray-600">Sat: 10:00 AM - 4:00 PM</p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="pt-6">
                                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                                <div className="flex space-x-4">
                                    {[
                                        { name: 'Facebook', icon: '📘', url: '#' },
                                        { name: 'Twitter', icon: '🐦', url: '#' },
                                        { name: 'Instagram', icon: '📷', url: '#' },
                                        { name: 'LinkedIn', icon: '💼', url: '#' }
                                    ].map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg hover:bg-primary-100 transition-colors"
                                            aria-label={social.name}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimatedWrapper>

                    {/* Contact Form */}
                    <AnimatedWrapper animation="slideInRight" className="lg:col-span-2">
                        <Card className="p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            placeholder="+91 1234567890"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                                            Company
                                        </label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            placeholder="Your company name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                                        Service Interested In
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="billboard">Billboard Advertising</option>
                                        <option value="transit">Transit Advertising</option>
                                        <option value="digital">Digital Signage</option>
                                        <option value="wall">Wall Branding</option>
                                        <option value="airport">Airport Advertising</option>
                                        <option value="mall">Mall Advertising</option>
                                    </select>
                                </div>


                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        placeholder="Tell us about your project requirements..."
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5 mr-2" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>

                            {/* Quick Contact Options */}
                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <h4 className="font-semibold text-gray-900 mb-4">Prefer to talk directly?</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <a
                                        href="tel:+919876543210"
                                        className="flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                                    >
                                        <Phone className="w-5 h-5 mr-2" />
                                        Call Now
                                    </a>
                                    <a
                                        href="https://wa.me/919876543210"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                    >
                                        <MessageCircle className="w-5 h-5 mr-2" />
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </Card>
                    </AnimatedWrapper>
                </div>

                {/* Map Section */}
                <AnimatedWrapper animation="fadeInUp" className="mt-16">
                    <div className="bg-gray-100 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Location</h3>
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                            <div className="w-full h-64 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
                                <div className="text-center">
                                    <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                                    <p className="text-gray-700 font-semibold">Mumbai Office</p>
                                    <p className="text-gray-600">123 Advertising Street, Media District</p>
                                    <p className="text-gray-600">Mumbai, Maharashtra 400001</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedWrapper>
            </div>
        </section>
    )
}
