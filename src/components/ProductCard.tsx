import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export interface Product {
  id: number
  title: string
  price: number
  category: string
  image: string
}

interface ProductCardProps {
  product: Product
}

const placeholderImages = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1546868871-af0de0ae72ab?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1485968573580-c0e6e0b1f9b6?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
]

export function ProductCard({ product }: ProductCardProps) {
  const img = placeholderImages[product.id % placeholderImages.length]

  return (
    <div className="group rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-square overflow-hidden rounded-t-lg bg-muted">
        <img
          src={img}
          alt={product.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {product.category}
        </p>
        <h3 className="mt-1 font-semibold leading-tight">{product.title}</h3>
        <p className="mt-2 text-lg font-bold">${product.price.toFixed(2)}</p>
        <Button asChild className="mt-3 w-full">
          <Link to={`/product/${product.id}`}>View Details</Link>
        </Button>
      </div>
    </div>
  )
}
