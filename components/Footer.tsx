import { Share2, MessageCircle, Mail } from 'lucide-react'

const socialLinks = [
  { icon: Share2, href: '#', label: 'LinkedIn' },
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <div className="text-2xl font-bold mb-1">accredian</div>
              <p className="text-sm text-gray-400">credentials that matter</p>
            </div>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Accredian Links */}
          <div className="space-y-4">
            <h4 className="font-bold">Accredian</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Why Accredian
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Links */}
          <div className="space-y-4">
            <h4 className="font-bold">Contact Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="mailto:enterprise@accredian.com" className="hover:text-white transition-colors">
                  enterprise@accredian.com
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <button className="btn-primary w-full">Enquire Now</button>
            <p className="text-sm text-gray-400">Speak with our Advisor</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Copyright */}
          <p className="text-center text-sm text-gray-400">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
