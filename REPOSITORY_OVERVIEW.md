# Full-Stack E-Commerce Feature Development

This project is a feature-rich Next.js storefront that showcases a product catalogue, persistent shopping cart, and guided checkout flow backed by mock APIs. It ships with a reusable component system so designers and developers can rapidly extend the shopping experience.

## Tech Stack
- **Framework**: Next.js 16 App Router with serverless route handlers (`app` directory) and React 19 components. 【F:app/layout.tsx†L1-L27】【F:app/api/products/route.ts†L1-L22】
- **Styling**: Tailwind CSS 4 with project-wide styles loaded through the root layout. 【F:app/layout.tsx†L1-L27】【F:app/globals.css†L1-L125】
- **State Management**: Persisted Zustand store for cart data, exposed through a custom hook. 【F:hooks/use-cart.tsx†L1-L57】
- **UI Toolkit**: Radix UI primitives wrapped in reusable components under `components/ui`. 【F:components/ui/button.tsx†L1-L60】
- **Utilities & Validation**: Type-safe helpers and validation routines centralised in `lib/`. 【F:lib/mock-data.ts†L1-L76】【F:lib/validation.ts†L1-L78】

## Getting Started
1. Install dependencies with your preferred package manager (the project uses pnpm by default):
   ```bash
   pnpm install
   ```
2. Launch the development server:
   ```bash
   pnpm dev
   ```
3. Open http://localhost:3000 to browse the storefront. The build (`pnpm build`) and production (`pnpm start`) scripts are also available. 【F:package.json†L1-L44】

## Project Structure
- `app/` – Application routes for the landing page, cart, checkout, order confirmation, and API handlers. 【F:app/page.tsx†L1-L15】【F:app/cart/page.tsx†L1-L13】【F:app/checkout/page.tsx†L1-L15】【F:app/order-confirmation/page.tsx†L1-L42】【F:app/api/checkout/route.ts†L1-L58】
- `components/` – Feature-driven UI such as the hero banner, product grid, checkout form, and layout header. 【F:components/header.tsx†L1-L37】【F:components/hero.tsx†L1-L14】【F:components/product-grid.tsx†L1-L47】【F:components/checkout-form.tsx†L1-L288】
- `hooks/` – Custom hooks, including the cart store abstraction. 【F:hooks/use-cart.tsx†L1-L57】
- `lib/` – Shared types, mock data, utility helpers, and validation logic consumed across routes and components. 【F:lib/mock-data.ts†L1-L76】【F:lib/validation.ts†L1-L78】
- `public/` – Static assets for product imagery and icons used throughout the catalogue. 【F:components/product-card.tsx†L1-L60】
- `styles/` – Additional Tailwind layer configuration beyond the default globals. 【F:styles/globals.css†L1-L125】

## Domain Features
### Product Catalogue
- Static mock products are exported from `lib/mock-data.ts` and served through the `/api/products` route with optional pagination and filtering. 【F:lib/mock-data.ts†L1-L76】【F:app/api/products/route.ts†L1-L22】
- The `ProductGrid` component fetches catalogue data client-side and renders a responsive card layout. 【F:components/product-grid.tsx†L1-L47】
- Each `ProductCard` supports stock messaging, toast notifications, and add-to-cart interactions. 【F:components/product-card.tsx†L1-L60】

### Shopping Cart
- The persisted Zustand store powers cart operations (add, remove, quantity updates, totals). 【F:hooks/use-cart.tsx†L1-L57】
- `CartContent` presents an editable order summary and checkout call to action. 【F:components/cart-content.tsx†L1-L110】
- The global `Header` shows the live cart count and links to cart/checkout flows. 【F:components/header.tsx†L1-L37】

### Checkout & Post-Purchase
- `CheckoutForm` validates user input, posts orders to the mock checkout API, and surfaces toast feedback. 【F:components/checkout-form.tsx†L1-L288】
- Validation rules are consolidated in `lib/validation.ts` for reuse and unit testing. 【F:lib/validation.ts†L1-L78】
- Successful submissions navigate to the order confirmation route, which highlights the generated order ID. 【F:app/api/checkout/route.ts†L1-L58】【F:app/order-confirmation/page.tsx†L1-L42】

### Layout & Theming
- `app/layout.tsx` composes typography, analytics, and toast support across every route. 【F:app/layout.tsx†L1-L27】
- The hero section introduces the storefront experience with marketing copy and responsive spacing. 【F:components/hero.tsx†L1-L14】
- `components/theme-provider.tsx` wraps `next-themes` for future dark/light theme toggles. 【F:components/theme-provider.tsx†L1-L10】

## Extending the Storefront
- Add new products by appending to `lib/mock-data.ts` or replace with an external data source and update the `/api/products` handler accordingly. 【F:lib/mock-data.ts†L1-L76】【F:app/api/products/route.ts†L1-L22】
- Implement real payment or inventory logic by integrating providers inside `app/api/checkout/route.ts`. 【F:app/api/checkout/route.ts†L1-L58】
- Reuse and compose primitives from `components/ui/` to maintain consistent styling for future features. 【F:components/ui/button.tsx†L1-L60】

