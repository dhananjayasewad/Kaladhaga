import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import CategoryCards from '@/components/home/CategoryCards'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import Testimonials from '@/components/home/Testimonials'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CategoryCards />
        <FeaturedProducts />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}
