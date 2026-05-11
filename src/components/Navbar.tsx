import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/context/CartContext"

const links = [
  { to: "/", label: "Products" },
  { to: "/cart", label: "Cart" },
]

export function Navbar() {
  const { itemCount } = useCart()

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          ShopApp
        </Link>
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Button key={link.to} variant="ghost" size="sm" asChild>
              <Link to={link.to} className="relative">
                {link.label}
                {link.to === "/cart" && itemCount > 0 && (
                  <Badge className="ml-1 h-5 min-w-5 rounded-full px-1.5 text-[10px]">
                    {itemCount}
                  </Badge>
                )}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  )
}
