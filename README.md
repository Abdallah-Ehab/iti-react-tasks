# Lab 3: Layouts & Dynamic Routing

React app built with Vite, TypeScript, shadcn/ui, and Tailwind CSS v4.

- **MainLayout** — application skeleton with a fixed Navbar (Home, Cart) and an `<Outlet />` for child pages
- **Routing** — React Router config with `MainLayout` as parent; child routes for ProductsList (`/`), ProductDetails (`/product/:id`), Cart (`/cart`), and a 404 catch-all (`*`)
- **ProductsList** — displays product cards in a responsive grid (1 col mobile, 3 col desktop). Filter buttons update the URL via `?category=` query params; dynamic heading reads the active filter
- **ProductDetails** — reads the `:id` path param via `useParams`, displays the ID, and provides a back-to-home button
- **Cart** — simple placeholder page
- **NotFound** — 404 page for unmatched routes

## Quick Start

```bash
npm install
npm run dev
```
