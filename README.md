# Full-Stack E-Commerce Feature Development

A Next.js 16 storefront demonstrating a modern shopping experience with a marketing landing page, browsable product catalogue, persisted cart, and guided checkout backed by mock APIs. The project highlights reusable UI primitives, type-safe utilities, and a Tailwind-powered design system that teams can extend for production commerce builds.

## Key Features
- **Product catalogue** with filtering-ready API routes and responsive grid cards.
- **Persistent cart** managed through a Zustand store and surfaced across the layout header, cart page, and checkout flow.
- **Checkout workflow** validating inputs on the client and server before navigating to a confirmation view.
- **Composable UI library** built on Radix UI primitives, Tailwind CSS, and utility components ready for reuse.
- **Mock data layer** in `lib/` for rapid prototyping that can be swapped for live services.

## Tech Stack
- [Next.js 16](https://nextjs.org/) App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [Radix UI](https://www.radix-ui.com/)

## Project Structure
```
app/                  # Route handlers, pages, and API endpoints
components/           # Feature and UI components (including components/ui primitives)
hooks/                # Custom hooks such as the persisted cart store
lib/                  # Mock data, validation helpers, and shared utilities
public/               # Static assets and product imagery
styles/               # Global Tailwind layers and additional styles
```

## Getting Started
1. Install dependencies (pnpm is recommended):
   ```bash
   pnpm install
   ```
2. Run the development server:
   ```bash
   pnpm dev
   ```
3. Visit [http://localhost:3000](http://localhost:3000) to explore the storefront.

### Additional Scripts
| Command | Description |
| ------- | ----------- |
| `pnpm build` | Create an optimized production build. |
| `pnpm start` | Launch the production server after building. |
| `pnpm lint`  | Run static analysis with ESLint. |

## Development Notes
- Application-wide providers, fonts, and global styles are configured in `app/layout.tsx` and `app/globals.css`.
- The shopping cart state is persisted to `localStorage` via Zustand middleware in `hooks/use-cart.tsx`.
- Checkout validation rules are centralised in `lib/validation.ts` and reused by both the form and API route.
- Mock products originate from `lib/mock-data.ts` and are surfaced through `app/api/products/route.ts`.

## Deployment
The project targets Node.js runtimes compatible with Next.js 16. Deploy by building (`pnpm build`) and hosting the `.next` output on a platform such as Vercel or any service supporting Next.js App Router applications.
