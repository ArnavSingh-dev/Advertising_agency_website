import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              Ranjeet<span className="text-secondary-500">Outdoor</span>
            </h3>
            <p className="text-gray-300 mb-4">
              Premier outdoor advertising agency providing innovative media solutions 
              across multiple cities with maximum visibility and impact.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-secondary-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-secondary-500 transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-secondary-500 transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-300 hover:text-secondary-500 transition-colors">Portfolio</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-secondary-500 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-secondary-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300 hover:text-secondary-500 transition-colors cursor-pointer">Billboard Advertising</span></li>
              <li><span className="text-gray-300 hover:text-secondary-500 transition-colors cursor-pointer">Transit Advertising</span></li>
              <li><span className="text-gray-300 hover:text-secondary-500 transition-colors cursor-pointer">Digital Signage</span></li>
              <li><span className="text-gray-300 hover:text-secondary-500 transition-colors cursor-pointer">Wall Branding</span></li>
              <li><span className="text-gray-300 hover:text-secondary-500 transition-colors cursor-pointer">Airport Advertising</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-secondary-500" />
                <span className="text-gray-300">+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-secondary-500" />
                <span className="text-gray-300">info@ranjeetoutdoor.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-secondary-500 mt-1" />
                <span className="text-gray-300">
                  123 Advertising Street<br />
                  Media District, Mumbai<br />
                  Maharashtra 400001
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Ranjeet Outdoor Advertising. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}