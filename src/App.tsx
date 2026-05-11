import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MainLayout } from "@/components/MainLayout"
import { ProductsList } from "@/components/ProductsList"
import { ProductDetails } from "@/components/ProductDetails"
import { Cart } from "@/components/Cart"
import { NotFound } from "@/components/NotFound"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<ProductsList />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
