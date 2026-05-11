import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

const links = [
  { to: "/", label: "Home" },
  { to: "/cart", label: "Cart" },
]

export function Navbar() {
  return (
    <nav className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          ShopApp
        </Link>
        <div className="flex gap-2">
          {links.map((link) => (
            <Button key={link.to} variant="ghost" asChild>
              <Link to={link.to}>{link.label}</Link>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  )
}
