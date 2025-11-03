import Link from 'next/link'
import { Heart, ShoppingCart, Star, ImageIcon } from 'lucide-react'
import { MockProduct } from '@/data/mockProducts'

interface ProductCardProps {
  product: MockProduct
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">

        {/* Product Image */}
        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 aspect-square flex items-center justify-center overflow-hidden">
          {/* Placeholder Image Icon */}
          <ImageIcon className="w-24 h-24 text-gray-300 transform group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="px-2.5 py-1 bg-primary-600 text-white text-xs font-semibold rounded-md">
                NEW
              </span>
            )}
            {product.discount > 0 && (
              <span className="px-2.5 py-1 bg-green-600 text-white text-xs font-semibold rounded-md">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              // TODO: Add to wishlist functionality
            }}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all opacity-0 group-hover:opacity-100"
          >
            <Heart className="w-5 h-5 text-gray-700 hover:text-primary-600" strokeWidth={2} />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Category */}
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
            {product.category}
          </p>

          {/* Product Name */}
          <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" strokeWidth={0} />
              <span className="ml-1 text-sm font-medium text-gray-700">{product.rating}</span>
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            {product.mrp > product.price && (
              <span className="text-sm text-gray-500 line-through">₹{product.mrp.toLocaleString()}</span>
            )}
          </div>

          {/* Stock Status */}
          <div className="mt-3">
            {product.inStock ? (
              <span className="text-xs text-green-600 font-medium">In Stock</span>
            ) : (
              <span className="text-xs text-red-600 font-medium">Out of Stock</span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              // TODO: Add to cart functionality
            }}
            className="mt-4 w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" strokeWidth={2} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  )
}
