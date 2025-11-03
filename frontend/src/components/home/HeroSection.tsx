import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary-50 via-primary-100 to-pink-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 sm:py-24 lg:py-32">

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-primary-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-pink-200 rounded-full opacity-20 blur-3xl"></div>

          <div className="relative text-center">
            {/* Small Tag */}
            <div className="mb-4 sm:mb-6">
              <span className="inline-block px-4 py-1.5 bg-white/80 backdrop-blur-sm text-primary-600 text-xs sm:text-sm font-semibold rounded-full shadow-sm">
                New Collection 2025
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 sm:mb-6">
              Embrace Your
              <span className="block text-primary-600 mt-2">Elegance</span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 sm:mb-10 px-4">
              Discover the finest collection of ethnic, western, and fusion fashion crafted for the modern Indian woman
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              <Link
                href="/categories"
                className="w-full sm:w-auto px-8 py-3.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 hover:shadow-xl"
              >
                Shop Now
              </Link>
              <Link
                href="/collections/new"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-md border border-gray-200"
              >
                View Collection
              </Link>
            </div>

            {/* Feature Tags */}
            <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Easy Returns</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Authentic Designs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
