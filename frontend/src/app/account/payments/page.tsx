'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface SavedCard {
  id: string
  type: 'card' | 'upi'
  cardNumber?: string
  cardHolder?: string
  expiryMonth?: string
  expiryYear?: string
  cardType?: 'visa' | 'mastercard' | 'rupay' | 'amex'
  upiId?: string
  isDefault: boolean
}

export default function PaymentsPage() {
  // Mock saved payment methods
  const [paymentMethods, setPaymentMethods] = useState<SavedCard[]>([
    {
      id: '1',
      type: 'card',
      cardNumber: '4532 **** **** 1234',
      cardHolder: 'PRIYA SHARMA',
      expiryMonth: '12',
      expiryYear: '2026',
      cardType: 'visa',
      isDefault: true
    },
    {
      id: '2',
      type: 'card',
      cardNumber: '5425 **** **** 5678',
      cardHolder: 'PRIYA SHARMA',
      expiryMonth: '06',
      expiryYear: '2025',
      cardType: 'mastercard',
      isDefault: false
    },
    {
      id: '3',
      type: 'upi',
      upiId: 'priya@paytm',
      isDefault: false
    }
  ])

  const [showAddCard, setShowAddCard] = useState(false)
  const [showAddUPI, setShowAddUPI] = useState(false)

  const handleSetDefault = (id: string) => {
    setPaymentMethods(paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === id
    })))
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this payment method?')) {
      setPaymentMethods(paymentMethods.filter(method => method.id !== id))
    }
  }

  const getCardIcon = (cardType?: string) => {
    switch(cardType) {
      case 'visa':
        return (
          <div className="text-blue-600 font-bold text-sm">VISA</div>
        )
      case 'mastercard':
        return (
          <div className="text-red-600 font-bold text-sm">MASTERCARD</div>
        )
      case 'rupay':
        return (
          <div className="text-green-600 font-bold text-sm">RUPAY</div>
        )
      case 'amex':
        return (
          <div className="text-blue-800 font-bold text-sm">AMEX</div>
        )
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Payment Methods</h1>
              <p className="text-gray-600">{paymentMethods.length} payment methods saved</p>
            </div>
            <Link
              href="/account"
              className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              Back to Account
            </Link>
          </div>

          {/* Add Payment Method Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => {
                setShowAddCard(!showAddCard)
                setShowAddUPI(false)
              }}
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
            >
              {showAddCard ? 'Cancel' : '+ Add Card'}
            </button>
            <button
              onClick={() => {
                setShowAddUPI(!showAddUPI)
                setShowAddCard(false)
              }}
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
            >
              {showAddUPI ? 'Cancel' : '+ Add UPI'}
            </button>
          </div>

          {/* Add Card Form */}
          {showAddCard && (
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Card</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    pattern="[0-9]{16}"
                    maxLength={16}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="JOHN DOE"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Expiry Month
                    </label>
                    <select
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">MM</option>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                        <option key={month} value={month.toString().padStart(2, '0')}>
                          {month.toString().padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Expiry Year
                    </label>
                    <select
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">YYYY</option>
                      {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map(year => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    CVV
                  </label>
                  <input
                    type="password"
                    required
                    pattern="[0-9]{3,4}"
                    maxLength={4}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="123"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">Set as default payment method</span>
                  </label>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault()
                      alert('Card added! (Demo)')
                      setShowAddCard(false)
                    }}
                    className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Add Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddCard(false)}
                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Add UPI Form */}
          {showAddUPI && (
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Add UPI ID</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="yourname@upi"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter your UPI ID (e.g., name@paytm, name@googlepay)
                  </p>
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">Set as default payment method</span>
                  </label>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault()
                      alert('UPI ID added! (Demo)')
                      setShowAddUPI(false)
                    }}
                    className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Add UPI ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddUPI(false)}
                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Saved Payment Methods */}
          {paymentMethods.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`bg-white rounded-lg shadow-sm p-6 border-2 transition-all ${
                    method.isDefault
                      ? 'border-primary-600'
                      : 'border-transparent hover:border-gray-200'
                  }`}
                >
                  {/* Default Badge */}
                  {method.isDefault && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                        DEFAULT METHOD
                      </span>
                    </div>
                  )}

                  {/* Card Details */}
                  {method.type === 'card' && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                          <div>
                            {getCardIcon(method.cardType)}
                            <p className="text-sm text-gray-500">Credit/Debit Card</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-lg font-mono font-semibold text-gray-900 mb-2">
                        {method.cardNumber}
                      </p>
                      <p className="text-sm text-gray-700 mb-1">
                        <span className="font-medium">Cardholder:</span> {method.cardHolder}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Expires:</span> {method.expiryMonth}/{method.expiryYear}
                      </p>
                    </div>
                  )}

                  {/* UPI Details */}
                  {method.type === 'upi' && (
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                        </svg>
                        <div>
                          <p className="font-semibold text-gray-900">UPI</p>
                          <p className="text-sm text-gray-500">Unified Payments Interface</p>
                        </div>
                      </div>
                      <p className="text-lg font-mono font-semibold text-gray-900">
                        {method.upiId}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-200">
                    {!method.isDefault && (
                      <button
                        onClick={() => handleSetDefault(method.id)}
                        className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        Set as Default
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(method.id)}
                      className="px-4 py-2 bg-gray-100 hover:bg-red-50 text-red-600 text-sm font-medium rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Empty State
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Payment Methods Saved</h2>
              <p className="text-gray-600 mb-8">Add your card or UPI for faster checkout!</p>
            </div>
          )}

          {/* Security Note */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Your payment information is secure</h3>
                <p className="text-sm text-blue-800">
                  We use industry-standard encryption to protect your payment details. Your CVV is never stored.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
