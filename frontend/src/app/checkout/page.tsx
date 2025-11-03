'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { mockProducts } from '@/data/mockProducts'

interface CartItem {
  id: string
  product: typeof mockProducts[0]
  selectedSize: string
  selectedColor: string
  quantity: number
}

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDelivery, setSelectedDelivery] = useState('standard')
  const [selectedPayment, setSelectedPayment] = useState('card')

  // Mock cart items
  const cartItems: CartItem[] = [
    {
      id: '1',
      product: mockProducts[0],
      selectedSize: 'Free Size',
      selectedColor: 'Red',
      quantity: 1
    },
    {
      id: '2',
      product: mockProducts[4],
      selectedSize: 'M',
      selectedColor: 'Purple',
      quantity: 2
    }
  ]

  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  })

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  const deliveryCharges = selectedDelivery === 'express' ? 199 : (subtotal >= 999 ? 0 : 99)
  const total = subtotal + deliveryCharges

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setShippingForm({
      ...shippingForm,
      [e.target.name]: e.target.value
    })
  }

  const handleContinueToDelivery = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentStep(2)
  }

  const handleContinueToPayment = () => {
    setCurrentStep(3)
  }

  const handlePlaceOrder = () => {
    // In real app, this would process the payment and create order
    alert('Order placed successfully! (Demo)')
  }

  const steps = [
    { number: 1, name: 'Shipping', icon: '📦' },
    { number: 2, name: 'Delivery', icon: '🚚' },
    { number: 3, name: 'Payment', icon: '💳' }
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Checkout</h1>
            <p className="text-gray-600">Complete your order</p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-lg sm:text-xl font-semibold transition-colors ${
                      currentStep >= step.number
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700 mt-2 hidden sm:block">{step.name}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 sm:w-24 h-1 mx-2 transition-colors ${
                      currentStep > step.number ? 'bg-primary-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Checkout Forms */}
            <div className="lg:col-span-2">

              {/* Step 1: Shipping Address */}
              {currentStep === 1 && (
                <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Shipping Address</h2>
                  <form onSubmit={handleContinueToDelivery} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          value={shippingForm.fullName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={shippingForm.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={shippingForm.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">Address *</label>
                      <textarea
                        name="address"
                        value={shippingForm.address}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="House No., Street, Area"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={shippingForm.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Mumbai"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">State *</label>
                        <input
                          type="text"
                          name="state"
                          value={shippingForm.state}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Maharashtra"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Pincode *</label>
                        <input
                          type="text"
                          name="pincode"
                          value={shippingForm.pincode}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="400001"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Landmark (Optional)</label>
                        <input
                          type="text"
                          name="landmark"
                          value={shippingForm.landmark}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Near XYZ Mall"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-primary-600/30"
                    >
                      Continue to Delivery
                    </button>
                  </form>
                </div>
              )}

              {/* Step 2: Delivery Method */}
              {currentStep === 2 && (
                <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Delivery Method</h2>

                  <div className="space-y-4 mb-6">
                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedDelivery === 'standard' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="delivery"
                        value="standard"
                        checked={selectedDelivery === 'standard'}
                        onChange={(e) => setSelectedDelivery(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-900">Standard Delivery</span>
                          <span className="font-semibold text-gray-900">{subtotal >= 999 ? 'FREE' : '₹99'}</span>
                        </div>
                        <p className="text-sm text-gray-600">Delivery in 5-7 business days</p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedDelivery === 'express' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="delivery"
                        value="express"
                        checked={selectedDelivery === 'express'}
                        onChange={(e) => setSelectedDelivery(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-900">Express Delivery</span>
                          <span className="font-semibold text-gray-900">₹199</span>
                        </div>
                        <p className="text-sm text-gray-600">Delivery in 2-3 business days</p>
                      </div>
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleContinueToPayment}
                      className="flex-1 px-6 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-primary-600/30"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Payment Method */}
              {currentStep === 3 && (
                <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>

                  <div className="space-y-4 mb-6">
                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'card' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={selectedPayment === 'card'}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">💳 Credit/Debit Card</span>
                        <p className="text-sm text-gray-600 mt-1">Pay securely using your card</p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'upi' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={selectedPayment === 'upi'}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">📱 UPI</span>
                        <p className="text-sm text-gray-600 mt-1">GooglePay, PhonePe, Paytm, etc.</p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'netbanking' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="netbanking"
                        checked={selectedPayment === 'netbanking'}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">🏦 Net Banking</span>
                        <p className="text-sm text-gray-600 mt-1">All major banks supported</p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'wallet' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="wallet"
                        checked={selectedPayment === 'wallet'}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">👛 Wallets</span>
                        <p className="text-sm text-gray-600 mt-1">Paytm, Amazon Pay, etc.</p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'cod' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={selectedPayment === 'cod'}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">💵 Cash on Delivery</span>
                        <p className="text-sm text-gray-600 mt-1">Pay when you receive</p>
                      </div>
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="flex-1 px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-green-600/30"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-3xl">{item.product.image}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">{item.product.name}</h3>
                        <p className="text-xs text-gray-500">
                          {item.selectedSize} • {item.selectedColor} • Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Charges</span>
                    {deliveryCharges === 0 ? (
                      <span className="font-medium text-green-600">FREE</span>
                    ) : (
                      <span className="font-medium text-gray-900">₹{deliveryCharges}</span>
                    )}
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
