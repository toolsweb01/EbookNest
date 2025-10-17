'use client'

import Link from 'next/link'
import { BookOpen, Instagram, Twitter, Linkedin, Mail, Shield, Globe, Zap } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Contact', href: '/contact' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Refunds', href: '/refunds' },
      { name: 'Status', href: '/status' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'GDPR', href: '/gdpr' },
    ]
  }

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/ebooknest' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/ebooknest' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/ebooknest' },
    { name: 'Email', icon: Mail, href: 'mailto:support@ebooknest.com' },
  ]

  const cryptoPayments = [
    { name: 'USDT', symbol: '₮' },
    { name: 'BTC', symbol: '₿' },
    { name: 'ETH', symbol: 'Ξ' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-teal" />
              <span className="text-xl font-bold font-poppins">EbookNest</span>
            </Link>
            
            <p className="text-gray-400 max-w-md">
              Empowering students worldwide with affordable, verified digital textbooks and study materials. 
              Join the future of education.
            </p>

            {/* Trust Indicators */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-teal" />
                <span className="text-sm text-gray-300">Secure USDT Payments</span>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-5 w-5 text-teal" />
                <span className="text-sm text-gray-300">Global Student Access</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-5 w-5 text-teal" />
                <span className="text-sm text-gray-300">Instant Digital Delivery</span>
              </div>
            </div>

            {/* Crypto Payments */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Accepted Cryptocurrencies</h4>
              <div className="flex space-x-4">
                {cryptoPayments.map((crypto) => (
                  <div
                    key={crypto.name}
                    className="bg-gray-800 px-3 py-2 rounded-lg text-sm font-medium"
                  >
                    {crypto.symbol} {crypto.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Newsletter */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <span className="text-sm text-gray-400">Stay updated:</span>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:border-teal"
                />
                <button className="bg-teal hover:bg-teal-600 px-4 py-2 rounded-r-lg text-sm font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {currentYear} EbookNest. All rights reserved. Empowering education worldwide.
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Made with ❤️ for students</span>
              <span>•</span>
              <span>Secured by Blockchain</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}