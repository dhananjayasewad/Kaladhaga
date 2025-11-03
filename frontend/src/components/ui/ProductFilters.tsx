'use client'

import { useState } from 'react'

interface FilterOptions {
  priceRange: { min: number; max: number }
  sizes: string[]
  colors: string[]
  discount: string[]
}

interface ProductFiltersProps {
  onFilterChange: (filters: any) => void
}

export default function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedDiscount, setSelectedDiscount] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 })

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size']
  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Black', 'White', 'Multicolor']
  const discounts = ['10% and above', '20% and above', '30% and above', '40% and above', '50% and above']

  const handleSizeToggle = (size: string) => {
    const updated = selectedSizes.includes(size)
      ? selectedSizes.filter(s => s !== size)
      : [...selectedSizes, size]
    setSelectedSizes(updated)
    onFilterChange({ sizes: updated, colors: selectedColors, discount: selectedDiscount, priceRange })
  }

  const handleColorToggle = (color: string) => {
    const updated = selectedColors.includes(color)
      ? selectedColors.filter(c => c !== color)
      : [...selectedColors, color]
    setSelectedColors(updated)
    onFilterChange({ sizes: selectedSizes, colors: updated, discount: selectedDiscount, priceRange })
  }

  const handleDiscountToggle = (discount: string) => {
    const updated = selectedDiscount.includes(discount)
      ? selectedDiscount.filter(d => d !== discount)
      : [...selectedDiscount, discount]
    setSelectedDiscount(updated)
    onFilterChange({ sizes: selectedSizes, colors: selectedColors, discount: updated, priceRange })
  }

  const handleClearAll = () => {
    setSelectedSizes([])
    setSelectedColors([])
    setSelectedDiscount([])
    setPriceRange({ min: 0, max: 10000 })
    onFilterChange({ sizes: [], colors: [], discount: [], priceRange: { min: 0, max: 10000 } })
  }

  return (
    <div className="space-y-6">
      {/* Clear All Button */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={handleClearAll}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Price Range */}
      <div className="pb-6 border-b border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Price Range</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) => {
                const newRange = { ...priceRange, min: Number(e.target.value) }
                setPriceRange(newRange)
                onFilterChange({ sizes: selectedSizes, colors: selectedColors, discount: selectedDiscount, priceRange: newRange })
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Min"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) => {
                const newRange = { ...priceRange, max: Number(e.target.value) }
                setPriceRange(newRange)
                onFilterChange({ sizes: selectedSizes, colors: selectedColors, discount: selectedDiscount, priceRange: newRange })
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      {/* Size Filter */}
      <div className="pb-6 border-b border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeToggle(size)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                selectedSizes.includes(size)
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="pb-6 border-b border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Color</h4>
        <div className="space-y-2">
          {colors.map((color) => (
            <label key={color} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedColors.includes(color)}
                onChange={() => handleColorToggle(color)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{color}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Discount Filter */}
      <div className="pb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Discount</h4>
        <div className="space-y-2">
          {discounts.map((discount) => (
            <label key={discount} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedDiscount.includes(discount)}
                onChange={() => handleDiscountToggle(discount)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{discount}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
