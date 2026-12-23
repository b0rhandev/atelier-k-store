import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import './index.css'
import './enhancements.css'
import App from './App.jsx'

try {
  const savedRoute = window.sessionStorage.getItem('atelier-k-route')
  if (savedRoute) {
    window.sessionStorage.removeItem('atelier-k-route')
    window.history.replaceState(
      null,
      '',
      `${import.meta.env.BASE_URL}${savedRoute.replace(/^\/+/, '')}`,
    )
  }
} catch {
  // Route restoration is optional when sessionStorage is unavailable.
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
