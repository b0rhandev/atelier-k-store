import { useCallback, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import AccountPage from './pages/AccountPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import CollectionPage from './pages/CollectionPage'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  return (
    <div className="app-shell">
      <Header onOpenCart={openCart} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/product/:id" element={<ProductDetailPage onOpenCart={openCart} />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/wishlist" element={<WishlistPage onOpenCart={openCart} />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="*" element={<main className="not-found"><h1>این صفحه پیدا نشد</h1><Link to="/">بازگشت به خانه ↖</Link></main>} />
      </Routes>
      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={closeCart} />
    </div>
  )
}
