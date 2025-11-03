'use client'

import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function OrdersPage() {
  // Mock order data
  const orders = [
    {
      id: '#12346',
      date: 'Nov 25, 2025',
      status: 'In Transit',
      statusColor: 'text-blue-600 bg-blue-50',
      items: 2,
      total: 5498,
      estimatedDelivery: 'Nov 28, 2025',
      products: [
        { name: 'Designer Anarkali Suit', image: '👘', price: 3499 },
        { name: 'Embroidered Silk Saree', image: '🥻', price: 4999 }
      ]
    },
    {
      id: '#12345',
      date: 'Nov 18, 2025',
      status: 'Delivered',
      statusColor: 'text-green-600 bg-green-50',
      items: 1,
      total: 2299,
      deliveredOn: 'Nov 22, 2025',
      products: [
        { name: 'Floral Maxi Dress', image: '👗', price: 2299 }
      ]
    },
    {
      id: '#12344',
      date: 'Nov 10, 2025',
      status: 'Delivered',
      statusColor: 'text-green-600 bg-green-50',
      items: 3,
      total: 8297,
      deliveredOn: 'Nov 15, 2025',
      products: [
        { name: 'Indo-Western Kurti', image: '👚', price: 1799 },
        { name: 'Casual Denim Jacket', image: '🧥', price: 1999 },
        { name: 'Party Wear Lehenga', image: '👑', price: 6999 }
      ]
    }
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">My Orders</h1>
              <p className="text-gray-600">{orders.length} orders found</p>
            </div>
            <Link
              href="/account"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              Back to Account
            </Link>
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">

                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Order Date</p>
                        <p className="font-semibold text-gray-900">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total</p>
                        <p className="font-semibold text-gray-900">₹{order.total.toLocaleString()}</p>
                      </div>
                    </div>
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4 mb-4">
                    {order.products.map((product, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-3xl">{product.image}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 truncate">{product.name}</h3>
                          <p className="text-sm text-gray-600">₹{product.price.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Info */}
                  {order.status === 'In Transit' && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 p-3 bg-blue-50 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Estimated delivery: <strong>{order.estimatedDelivery}</strong></span>
                    </div>
                  )}

                  {order.status === 'Delivered' && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 p-3 bg-green-50 rounded-lg">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Delivered on: <strong>{order.deliveredOn}</strong></span>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">
                      Track Order
                    </button>
                    <button className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors">
                      View Details
                    </button>
                    {order.status === 'Delivered' && (
                      <button className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors">
                        Return/Exchange
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State (if no orders) */}
          {/* Uncomment this if orders array is empty
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Orders Yet</h2>
            <p className="text-gray-600 mb-8">You haven't placed any orders. Start shopping now!</p>
            <Link
              href="/categories/all"
              className="inline-block px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
            >
              Start Shopping
            </Link>
          </div>
          */}
        </div>
      </main>
      <Footer />
    </>
  )
}
