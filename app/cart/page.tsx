import { CartContent } from "@/components/cart-content"
import { Header } from "@/components/header"

export default function CartPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>
        <CartContent />
      </main>
    </div>
  )
}
