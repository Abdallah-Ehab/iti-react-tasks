import { useSearchParams } from "react-router-dom"
import { ProductCard, type Product } from "@/components/ProductCard"
import { Button } from "@/components/ui/button"

const allProducts: Product[] = [
  { id: 1, title: "Wireless Headphones", price: 79.99, category: "Electronics", image: "" },
  { id: 2, title: "Leather Watch", price: 149.99, category: "Accessories", image: "" },
  { id: 3, title: "Running Shoes", price: 99.99, category: "Clothing", image: "" },
  { id: 4, title: "Bluetooth Speaker", price: 49.99, category: "Electronics", image: "" },
  { id: 5, title: "Sunglasses", price: 29.99, category: "Accessories", image: "" },
  { id: 6, title: "Cotton T-Shirt", price: 24.99, category: "Clothing", image: "" },
  { id: 7, title: "Smart Watch", price: 199.99, category: "Electronics", image: "" },
  { id: 8, title: "Leather Belt", price: 39.99, category: "Accessories", image: "" },
  { id: 9, title: "Denim Jacket", price: 89.99, category: "Clothing", image: "" },
]

const categories = ["Electronics", "Clothing", "Accessories"]

export function ProductsList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get("category")

  const filtered = activeCategory
    ? allProducts.filter((p) => p.category === activeCategory)
    : allProducts

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold">
        {activeCategory
          ? `Currently Browsing: ${activeCategory}`
          : "All Products"}
      </h1>
      <p className="mb-6 text-muted-foreground">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        <Button
          variant={!activeCategory ? "default" : "outline"}
          onClick={() => setSearchParams({})}
        >
          All
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            onClick={() => setSearchParams({ category: cat })}
          >
            Show {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
