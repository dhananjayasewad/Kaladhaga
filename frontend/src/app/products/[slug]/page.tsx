'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ProductCard from '@/components/ui/ProductCard'
import { mockProducts } from '@/data/mockProducts'

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params

  // Find product by slug
  const product = mockProducts.find(p => p.slug === slug)

  // Redirect if product not found
  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
            <Link href="/categories/all" className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg inline-block">
              Browse All Products
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  // Get related products (same category, different product)
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1)
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href={`/categories/${product.category}`} className="text-gray-500 hover:text-gray-700 capitalize">
              {product.category}
            </Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>

          {/* Product Main Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-8">

              {/* Product Image */}
              <div className="space-y-4">
                <div className="relative bg-gray-100 rounded-lg aspect-square flex items-center justify-center overflow-hidden group">
                  <div className="text-9xl transform group-hover:scale-110 transition-transform duration-300">
                    {product.image}
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-md">
                        NEW
                      </span>
                    )}
                    {product.discount > 0 && (
                      <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-md">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-4 right-4 p-3 bg-white rounded-full hover:bg-gray-50 shadow-md transition-colors">
                    <svg className="w-6 h-6 text-gray-700 hover:text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>

                {/* Thumbnail Images (Placeholder) */}
                <div className="grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-gray-100 rounded-lg aspect-square flex items-center justify-center cursor-pointer hover:ring-2 ring-primary-500 transition-all">
                      <span className="text-3xl">{product.image}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                {/* Category */}
                <p className="text-sm text-gray-500 uppercase tracking-wider">{product.category}</p>

                {/* Product Name */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-sm font-medium text-gray-700">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  {product.mrp > product.price && (
                    <>
                      <span className="text-xl text-gray-500 line-through">₹{product.mrp.toLocaleString()}</span>
                      <span className="text-sm font-semibold text-green-600">Save ₹{(product.mrp - product.price).toLocaleString()}</span>
                    </>
                  )}
                </div>

                {/* Stock Status */}
                <div>
                  {product.inStock ? (
                    <span className="inline-flex items-center gap-2 text-green-600 font-medium">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-red-600 font-medium">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Size Selector */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Select Size: <span className="font-normal text-gray-600">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedSize === size
                            ? 'bg-primary-600 text-white ring-2 ring-primary-600'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selector */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Select Color: <span className="font-normal text-gray-600">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedColor === color
                            ? 'bg-primary-600 text-white ring-2 ring-primary-600'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Quantity</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleQuantityChange('decrease')}
                      className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="w-16 text-center text-lg font-semibold">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange('increase')}
                      className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 px-6 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-primary-600/30">
                    Add to Cart
                  </button>
                  <button className="px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors">
                    Buy Now
                  </button>
                </div>

                {/* Product Features */}
                <div className="pt-6 border-t border-gray-200 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Free Shipping on orders above ₹999</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>7 Days Easy Return & Exchange</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>100% Authentic Products</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
            {/* Tab Headers */}
            <div className="border-b border-gray-200">
              <nav className="flex overflow-x-auto">
                {['description', 'reviews', 'size-guide'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab === 'description' && 'Description'}
                    {tab === 'reviews' && `Reviews (${product.reviews})`}
                    {tab === 'size-guide' && 'Size Guide'}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6 sm:p-8">
              {activeTab === 'description' && (
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {product.name} - A beautiful piece from our {product.category} collection. This product features
                    premium quality fabric and exquisite craftsmanship. Perfect for any occasion, combining traditional
                    elegance with modern comfort.
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Features:</h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>Premium quality fabric</li>
                    <li>Comfortable and breathable</li>
                    <li>Available in multiple sizes and colors</li>
                    <li>Easy to maintain</li>
                    <li>Perfect fit and finish</li>
                  </ul>
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Care Instructions:</h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>Hand wash or gentle machine wash</li>
                    <li>Do not bleach</li>
                    <li>Dry in shade</li>
                    <li>Iron on low heat</li>
                  </ul>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-8 pb-6 border-b border-gray-200">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900">{product.rating}</div>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{product.reviews} reviews</div>
                    </div>
                  </div>

                  {/* Sample Review */}
                  <div className="space-y-4">
                    <div className="pb-6 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-lg">
                          👤
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-semibold text-gray-900">Priya S.</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700 mb-2">
                            Absolutely love this product! The quality is excellent and the fit is perfect. Highly recommend!
                          </p>
                          <p className="text-sm text-gray-500">Verified Purchase • 2 weeks ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'size-guide' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Size Chart</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Size</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Chest (inches)</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Waist (inches)</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Length (inches)</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-700">
                        <tr className="border-b border-gray-100">
                          <td className="py-3 px-4">XS</td>
                          <td className="py-3 px-4">32-34</td>
                          <td className="py-3 px-4">26-28</td>
                          <td className="py-3 px-4">38-40</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-3 px-4">S</td>
                          <td className="py-3 px-4">34-36</td>
                          <td className="py-3 px-4">28-30</td>
                          <td className="py-3 px-4">40-42</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-3 px-4">M</td>
                          <td className="py-3 px-4">36-38</td>
                          <td className="py-3 px-4">30-32</td>
                          <td className="py-3 px-4">42-44</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-3 px-4">L</td>
                          <td className="py-3 px-4">38-40</td>
                          <td className="py-3 px-4">32-34</td>
                          <td className="py-3 px-4">44-46</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-3 px-4">XL</td>
                          <td className="py-3 px-4">40-42</td>
                          <td className="py-3 px-4">34-36</td>
                          <td className="py-3 px-4">46-48</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
