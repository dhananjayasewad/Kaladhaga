'use client'

import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function AccountPage() {
  // Mock user data
  const user = {
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    memberSince: 'January 2024'
  }

  const accountSections = [
    {
      title: 'Orders',
      description: 'Track, return, or buy things again',
      icon: '📦',
      href: '/account/orders',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Wishlist',
      description: 'View your saved products',
      icon: '❤️',
      href: '/account/wishlist',
      color: 'bg-pink-50 text-pink-600'
    },
    {
      title: 'Addresses',
      description: 'Manage your saved addresses',
      icon: '📍',
      href: '/account/addresses',
      color: 'bg-green-50 text-green-600'
    },
    {
      title: 'Profile Settings',
      description: 'Edit your personal information',
      icon: '👤',
      href: '/account/profile',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      title: 'Payment Methods',
      description: 'Manage saved cards and UPI',
      icon: '💳',
      href: '/account/payments',
      color: 'bg-yellow-50 text-yellow-600'
    },
    {
      title: 'Notifications',
      description: 'Manage email and SMS preferences',
      icon: '🔔',
      href: '/account/notifications',
      color: 'bg-indigo-50 text-indigo-600'
    }
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary-600 to-pink-600 rounded-lg shadow-sm p-6 sm:p-8 mb-8 text-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
                <p className="text-primary-100">Member since {user.memberSince}</p>
              </div>
              <button className="px-6 py-2.5 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                Logout
              </button>
            </div>
          </div>

          {/* Account Sections Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {accountSections.map((section) => (
              <Link
                key={section.title}
                href={section.href}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-lg ${section.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                  {section.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {section.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>

            <div className="space-y-4">
              {/* Activity Item 1 */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Order Delivered</p>
                  <p className="text-sm text-gray-600">Your order #12345 has been delivered successfully</p>
                  <p className="text-xs text-gray-500 mt-1">2 days ago</p>
                </div>
              </div>

              {/* Activity Item 2 */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Order Placed</p>
                  <p className="text-sm text-gray-600">Order #12346 has been placed</p>
                  <p className="text-xs text-gray-500 mt-1">5 days ago</p>
                </div>
              </div>

              {/* Activity Item 3 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Item Added to Wishlist</p>
                  <p className="text-sm text-gray-600">You added "Designer Anarkali Suit" to your wishlist</p>
                  <p className="text-xs text-gray-500 mt-1">1 week ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Need Help?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/contact" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-all">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">Contact Us</p>
                  <p className="text-xs text-gray-600">Get in touch</p>
                </div>
              </Link>

              <Link href="/faqs" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-all">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">FAQs</p>
                  <p className="text-xs text-gray-600">Find answers</p>
                </div>
              </Link>

              <Link href="/track-order" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-all">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">Track Order</p>
                  <p className="text-xs text-gray-600">Check status</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
