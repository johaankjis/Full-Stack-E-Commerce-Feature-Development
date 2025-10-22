import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { orderId?: string }
}) {
  const orderId = searchParams.orderId || "N/A"

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardContent className="flex flex-col items-center py-16 text-center">
              <CheckCircle className="mb-4 h-16 w-16 text-green-600" />
              <h1 className="mb-2 text-3xl font-bold">Order Confirmed!</h1>
              <p className="mb-6 text-muted-foreground">
                Thank you for your purchase. Your order has been successfully placed.
              </p>
              <div className="mb-8 rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-xl font-bold">{orderId}</p>
              </div>
              <p className="mb-8 text-sm text-muted-foreground">
                You will receive an email confirmation shortly with your order details and tracking information.
              </p>
              <Link href="/">
                <Button size="lg">Continue Shopping</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
