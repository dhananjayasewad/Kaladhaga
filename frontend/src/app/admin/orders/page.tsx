'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Order {
  id: string
  customer: {
    name: string
    email: string
  }
  date: string
  items: number
  amount: number
  status: 'pending' | 'processing' | 'in-transit' | 'delivered' | 'cancelled'
  paymentMethod: string
  shippingAddress: string
}

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Mock orders data
  const allOrders: Order[] = [
    {
      id: '#12346',
      customer: { name: 'Priya Sharma', email: 'priya@example.com' },
      date: 'Nov 25, 2025',
      items: 2,
      amount: 5498,
      status: 'in-transit',
      paymentMethod: 'Card',
      shippingAddress: 'Mumbai, Maharashtra'
    },
    {
      id: '#12345',
      customer: { name: 'Ananya Desai', email: 'ananya@example.com' },
      date: 'Nov 24, 2025',
      items: 1,
      amount: 3299,
      status: 'processing',
      paymentMethod: 'UPI',
      shippingAddress: 'Bangalore, Karnataka'
    },
    {
      id: '#12344',
      customer: { name: 'Kavya Reddy', email: 'kavya@example.com' },
      date: 'Nov 23, 2025',
      items: 3,
      amount: 7890,
      status: 'delivered',
      paymentMethod: 'Card',
      shippingAddress: 'Hyderabad, Telangana'
    },
    {
      id: '#12343',
      customer: { name: 'Meera Patel', email: 'meera@example.com' },
      date: 'Nov 22, 2025',
      items: 1,
      amount: 4599,
      status: 'pending',
      paymentMethod: 'COD',
      shippingAddress: 'Ahmedabad, Gujarat'
    },
    {
      id: '#12342',
      customer: { name: 'Riya Singh', email: 'riya@example.com' },
      date: 'Nov 21, 2025',
      items: 2,
      amount: 2199,
      status: 'delivered',
      paymentMethod: 'UPI',
      shippingAddress: 'Delhi, NCR'
    },
    {
      id: '#12341',
      customer: { name: 'Sana Khan', email: 'sana@example.com' },
      date: 'Nov 20, 2025',
      items: 1,
      amount: 3999,
      status: 'cancelled',
      paymentMethod: 'Card',
      shippingAddress: 'Pune, Maharashtra'
    }
  ]

  // Filter orders
  const filteredOrders = allOrders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-gray-100 text-gray-700',
      processing: 'bg-yellow-100 text-yellow-700',
      'in-transit': 'bg-blue-100 text-blue-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    }
    return badges[status as keyof typeof badges]
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      pending: 'Pending',
      processing: 'Processing',
      'in-transit': 'In Transit',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    }
    return labels[status as keyof typeof labels]
  }

  // Stats
  const stats = {
    total: allOrders.length,
    pending: allOrders.filter(o => o.status === 'pending').length,
    processing: allOrders.filter(o => o.status === 'processing').length,
    'in-transit': allOrders.filter(o => o.status === 'in-transit').length,
    delivered: allOrders.filter(o => o.status === 'delivered').length,
    cancelled: allOrders.filter(o => o.status === 'cancelled').length
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Orders</h1>
        <p className="text-gray-600">{filteredOrders.length} orders found</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <button
          onClick={() => setStatusFilter('all')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'all'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-xs text-gray-600 mt-1">All Orders</p>
        </button>

        <button
          onClick={() => setStatusFilter('pending')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'pending'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-gray-700">{stats.pending}</p>
          <p className="text-xs text-gray-600 mt-1">Pending</p>
        </button>

        <button
          onClick={() => setStatusFilter('processing')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'processing'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-yellow-700">{stats.processing}</p>
          <p className="text-xs text-gray-600 mt-1">Processing</p>
        </button>

        <button
          onClick={() => setStatusFilter('in-transit')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'in-transit'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-blue-700">{stats['in-transit']}</p>
          <p className="text-xs text-gray-600 mt-1">In Transit</p>
        </button>

        <button
          onClick={() => setStatusFilter('delivered')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'delivered'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-green-700">{stats.delivered}</p>
          <p className="text-xs text-gray-600 mt-1">Delivered</p>
        </button>

        <button
          onClick={() => setStatusFilter('cancelled')}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            statusFilter === 'cancelled'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-red-700">{stats.cancelled}</p>
          <p className="text-xs text-gray-600 mt-1">Cancelled</p>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order ID, customer name or email..."
            className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{order.customer.name}</p>
                      <p className="text-xs text-gray-600">{order.customer.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.items}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    ₹{order.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Link>
                      <button
                        onClick={() => alert('Update status coming soon!')}
                        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Update Status"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  )
}
