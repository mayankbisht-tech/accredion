'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Stats', href: '#stats' },
  { label: 'Clients', href: '#clients' },
  { label: 'Accredian Edge', href: '#edge' },
  { label: 'CAT', href: '#cat' },
  { label: 'How It Works', href: '#how' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="section-container flex items-center justify-between py-4 gap-4">
        {/* Logo */}
        <div className="flex-shrink-0 mr-4">
          <a href="#" className="flex items-center gap-1">
            <div className="text-2xl font-bold text-blue-600">accredian</div>
            <div className="text-xs text-gray-500 hidden sm:block whitespace-nowrap">credentials that matter</div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 flex-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <button className="btn-primary hidden sm:inline-flex text-sm px-4 py-2">
            Enquire Now
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="section-container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="btn-primary w-full text-sm py-2 mt-2">Enquire Now</button>
          </div>
        </div>
      )}
    </nav>
  )
}
