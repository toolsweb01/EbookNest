import Hero from '@/components/Hero'
import FeaturedBooks from '@/components/FeaturedBooks'
import ExclusiveDeals from '@/components/ExclusiveDeals'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedBooks />
      <ExclusiveDeals />
      <Testimonials />
      <Newsletter />
    </div>
  )
}