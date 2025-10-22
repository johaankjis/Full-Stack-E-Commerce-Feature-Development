import { ProductGrid } from "@/components/product-grid"
import { Hero } from "@/components/hero"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <main className="container mx-auto px-4 py-12">
        <ProductGrid />
      </main>
    </div>
  )
}
