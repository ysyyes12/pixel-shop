import Hero from '@/components/Hero'
import Products from '@/components/Products'
import Features from '@/components/Features'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Hero />
      <Products />
      <Features />
      <Footer />
    </main>
  )
}
