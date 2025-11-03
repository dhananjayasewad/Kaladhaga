// Shared types between backend and frontend

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: 'customer' | 'admin' | 'seller'
  createdAt: Date
}

export interface Product {
  id: string
  sku: string
  title: string
  slug: string
  description: string
  price: number
  mrp: number
  images: string[]
  status: 'published' | 'draft'
  createdAt: Date
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
