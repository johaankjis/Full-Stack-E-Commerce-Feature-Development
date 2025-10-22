import { CheckoutForm } from "@/components/checkout-form"
import { Header } from "@/components/header"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-8 text-3xl font-bold">Checkout</h1>
          <CheckoutForm />
        </div>
      </main>
    </div>
  )
}
