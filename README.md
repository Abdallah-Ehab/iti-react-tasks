# Ecommerce Application

React app built with Vite, TypeScript, shadcn/ui, and Tailwind CSS v4.

- **Products List** (`/`) — fetches from DummyJSON API with pagination, stock badges, and responsive grid
- **Product Details** (`/product/:id`) — image gallery, category/brand labels, quantity selector, and add-to-cart
- **Cart** (`/cart`) — real cart state with quantity controls, remove, clear, and total
- **Register** (`/register`) — form with native validation (email format, username no-spaces, password complexity, confirm match)
- **NotFound** — 404 catch-all for unmatched routes
- **State Management** — CartContext for global cart state (badge count in Navbar)

## Quick Start

```bash
npm install
npm run dev
```
