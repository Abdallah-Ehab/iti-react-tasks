import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="rounded-lg border bg-card p-8 shadow-sm">
        <h1 className="mb-4 text-3xl font-bold">Product Details</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          Fetching detailed data for Product ID:{" "}
          <span className="font-mono font-bold text-foreground">{id}</span>
        </p>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    </div>
  )
}
