import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, Settings, CreditCard, Smartphone, Wallet, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { name: 'Ethnic Wear', href: '/categories/ethnic' },
      { name: 'Western Wear', href: '/categories/western' },
      { name: 'Fusion Wear', href: '/categories/fusion' },
      { name: 'New Arrivals', href: '/collections/new' },
      { name: 'Sale', href: '/sale' },
    ],
    help: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Track Order', href: '/track-order' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'FAQs', href: '/faqs' },
    ],
    policies: [
      { name: 'Shipping Policy', href: '/policies/shipping' },
      { name: 'Return & Exchange', href: '/policies/returns' },
      { name: 'Privacy Policy', href: '/policies/privacy' },
      { name: 'Terms & Conditions', href: '/policies/terms' },
      { name: 'Refund Policy', href: '/policies/refund' },
    ],
  }

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Pinterest', href: '#', icon: Settings }, // Using Settings as placeholder for Pinterest
    { name: 'YouTube', href: '#', icon: Youtube },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl sm:text-3xl font-bold text-white">Kaladhaga</span>
            </Link>
            <p className="text-sm sm:text-base mb-6 leading-relaxed">
              Your destination for authentic Indian fashion. Discover the perfect blend of tradition and modernity in every piece.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">Subscribe to our Newsletter</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white placeholder-gray-500 text-sm"
                />
                <button className="px-4 sm:px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors whitespace-nowrap text-sm">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">Follow Us</h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-5 h-5" strokeWidth={2} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Shop</h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Help & Support</h3>
            <ul className="space-y-2.5">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Policies</h3>
            <ul className="space-y-2.5">
              {footerLinks.policies.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Copyright */}
            <p className="text-sm text-gray-400 text-center sm:text-left">
              © {currentYear} Kaladhaga. All rights reserved.
            </p>

            {/* Admin Access & Payment Methods */}
            <div className="flex items-center gap-6">
              {/* Admin Button */}
              <Link
                href="/admin"
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white text-sm font-medium rounded-lg transition-colors border border-gray-700"
              >
                <Settings className="w-4 h-4" strokeWidth={2} />
                Admin
              </Link>

              {/* Payment Methods */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-400 hidden sm:inline">We accept:</span>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-gray-400" strokeWidth={1.5} title="Credit/Debit Cards" />
                  <Smartphone className="w-6 h-6 text-gray-400" strokeWidth={1.5} title="UPI" />
                  <Wallet className="w-6 h-6 text-gray-400" strokeWidth={1.5} title="Wallets" />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" strokeWidth={0} /> in India | Proudly serving customers across the globe
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
