import { NextResponse } from "next/server"
import { mockProducts } from "@/lib/mock-data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")
  const category = searchParams.get("category")

  // Filter by category if provided
  const products = category ? mockProducts.filter((p) => p.category === category) : mockProducts

  // Pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedProducts = products.slice(startIndex, endIndex)

  return NextResponse.json({
    products: paginatedProducts,
    total: products.length,
    page,
    totalPages: Math.ceil(products.length / limit),
  })
}
