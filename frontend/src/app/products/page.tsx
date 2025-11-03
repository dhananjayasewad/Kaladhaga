'use client'

import { redirect } from 'next/navigation'

export default function ProductsPage() {
  // Redirect to all products category
  redirect('/categories/all')
}
