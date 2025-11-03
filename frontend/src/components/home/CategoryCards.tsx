import Link from 'next/link'
import { Flower2, Shirt, Sparkles, ArrowRight } from 'lucide-react'

export default function CategoryCards() {
  const categories = [
    {
      name: 'Ethnic',
      description: 'Traditional wear with modern elegance',
      href: '/categories/ethnic',
      icon: Flower2,
      bgGradient: 'from-orange-50 to-red-50',
      textColor: 'text-orange-900',
      iconColor: 'text-orange-600',
      buttonColor: 'bg-orange-600 hover:bg-orange-700',
    },
    {
      name: 'Western',
      description: 'Contemporary styles for every occasion',
      href: '/categories/western',
      icon: Shirt,
      bgGradient: 'from-blue-50 to-purple-50',
      textColor: 'text-purple-900',
      iconColor: 'text-purple-600',
      buttonColor: 'bg-purple-600 hover:bg-purple-700',
    },
    {
      name: 'Fusion',
      description: 'Where tradition meets contemporary',
      href: '/categories/fusion',
      icon: Sparkles,
      bgGradient: 'from-pink-50 to-rose-50',
      textColor: 'text-pink-900',
      iconColor: 'text-pink-600',
      buttonColor: 'bg-pink-600 hover:bg-pink-700',
    },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Shop by Category
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our curated collections designed for every style and occasion
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group"
            >
              <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.bgGradient} p-8 sm:p-10 h-full transition-all duration-300 hover:shadow-xl hover:scale-105 border border-gray-100`}>

                {/* Icon */}
                <div className="mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <category.icon className={`w-16 h-16 sm:w-20 sm:h-20 ${category.iconColor}`} strokeWidth={1.5} />
                </div>

                {/* Category Name */}
                <h3 className={`text-2xl sm:text-3xl font-bold ${category.textColor} mb-2 sm:mb-3`}>
                  {category.name}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                  {category.description}
                </p>

                {/* CTA Button */}
                <div className={`inline-flex items-center space-x-2 px-5 py-2.5 ${category.buttonColor} text-white font-medium rounded-lg transition-all duration-300 shadow-md group-hover:shadow-lg`}>
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Decorative Element */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
