'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface NotificationSettings {
  email: {
    orderUpdates: boolean
    promotions: boolean
    newsletter: boolean
    recommendations: boolean
    priceDrops: boolean
    backInStock: boolean
  }
  sms: {
    orderUpdates: boolean
    deliveryAlerts: boolean
    promotions: boolean
  }
  push: {
    orderUpdates: boolean
    offers: boolean
    newArrivals: boolean
  }
}

export default function NotificationsPage() {
  const [settings, setSettings] = useState<NotificationSettings>({
    email: {
      orderUpdates: true,
      promotions: true,
      newsletter: false,
      recommendations: true,
      priceDrops: true,
      backInStock: true
    },
    sms: {
      orderUpdates: true,
      deliveryAlerts: true,
      promotions: false
    },
    push: {
      orderUpdates: true,
      offers: false,
      newArrivals: true
    }
  })

  const handleToggle = (
    category: 'email' | 'sms' | 'push',
    setting: string
  ) => {
    setSettings({
      ...settings,
      [category]: {
        ...settings[category],
        [setting]: !settings[category][setting as keyof typeof settings[typeof category]]
      }
    })
  }

  const handleSave = () => {
    console.log('Saving notification settings:', settings)
    alert('Notification preferences updated! (Demo)')
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Notification Settings</h1>
              <p className="text-gray-600">Manage how you receive updates from us</p>
            </div>
            <Link
              href="/account"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              Back to Account
            </Link>
          </div>

          {/* Email Notifications */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Email Notifications</h2>
                <p className="text-sm text-gray-600">Receive updates via email</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Order Updates */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Order Updates</h3>
                  <p className="text-sm text-gray-600">
                    Order confirmation, shipping updates, and delivery notifications
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.orderUpdates}
                    onChange={() => handleToggle('email', 'orderUpdates')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Promotions */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Promotions & Offers</h3>
                  <p className="text-sm text-gray-600">
                    Special deals, seasonal sales, and exclusive offers
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.promotions}
                    onChange={() => handleToggle('email', 'promotions')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Newsletter */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Newsletter</h3>
                  <p className="text-sm text-gray-600">
                    Fashion tips, styling guides, and trend updates
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.newsletter}
                    onChange={() => handleToggle('email', 'newsletter')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Recommendations */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Personalized Recommendations</h3>
                  <p className="text-sm text-gray-600">
                    Product suggestions based on your browsing and purchase history
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.recommendations}
                    onChange={() => handleToggle('email', 'recommendations')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Price Drops */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Price Drop Alerts</h3>
                  <p className="text-sm text-gray-600">
                    Get notified when items in your wishlist go on sale
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.priceDrops}
                    onChange={() => handleToggle('email', 'priceDrops')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Back in Stock */}
              <div className="flex items-start justify-between py-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Back in Stock Alerts</h3>
                  <p className="text-sm text-gray-600">
                    Notify when out-of-stock items become available again
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.email.backInStock}
                    onChange={() => handleToggle('email', 'backInStock')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* SMS Notifications */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">SMS Notifications</h2>
                <p className="text-sm text-gray-600">Receive updates via text message</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Order Updates */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Order Updates</h3>
                  <p className="text-sm text-gray-600">
                    Order confirmation and status updates
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.sms.orderUpdates}
                    onChange={() => handleToggle('sms', 'orderUpdates')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Delivery Alerts */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Delivery Alerts</h3>
                  <p className="text-sm text-gray-600">
                    Out for delivery and delivery completion notifications
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.sms.deliveryAlerts}
                    onChange={() => handleToggle('sms', 'deliveryAlerts')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Promotions */}
              <div className="flex items-start justify-between py-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Promotional Messages</h3>
                  <p className="text-sm text-gray-600">
                    Flash sales and limited-time offers
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.sms.promotions}
                    onChange={() => handleToggle('sms', 'promotions')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Push Notifications */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Push Notifications</h2>
                <p className="text-sm text-gray-600">Browser and app notifications</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Order Updates */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Order Updates</h3>
                  <p className="text-sm text-gray-600">
                    Real-time order status updates
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.push.orderUpdates}
                    onChange={() => handleToggle('push', 'orderUpdates')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* Offers */}
              <div className="flex items-start justify-between py-4 border-b border-gray-200">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Special Offers</h3>
                  <p className="text-sm text-gray-600">
                    Flash sales and exclusive deals
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.push.offers}
                    onChange={() => handleToggle('push', 'offers')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              {/* New Arrivals */}
              <div className="flex items-start justify-between py-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">New Arrivals</h3>
                  <p className="text-sm text-gray-600">
                    Latest collections and trending styles
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.push.newArrivals}
                    onChange={() => handleToggle('push', 'newArrivals')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-primary-600/30"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
