import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { formatCurrency } from '../utils/formatCurrency'

export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const normalizedQuery = query.trim().toLocaleLowerCase('fa-IR')
  const matches = normalizedQuery
    ? products.filter((product) => `${product.name} ${product.category}`.toLocaleLowerCase('fa-IR').includes(normalizedQuery)).slice(0, 5)
    : []

  useEffect(() => {
    inputRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const showResults = (event) => {
    event.preventDefault()
    navigate(`/collection${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`)
    onClose()
  }

  return (
    <div className="search-overlay-layer">
      <button className="search-overlay-backdrop" onClick={onClose} aria-label="بستن جست‌وجو" />
      <section className="search-overlay" role="dialog" aria-modal="true" aria-label="جست‌وجوی محصولات" dir="rtl">
        <form className="search-overlay-form" onSubmit={showResults}>
          <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام محصول را بنویسید…" aria-label="جست‌وجو در مجموعه" />
          <button type="submit">جست‌وجو</button>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="بستن">×</button>
        </form>
        {query.trim() && (
          <div className="search-results">
            {matches.length ? matches.map((product) => (
              <Link className="search-result" key={product.id} to={`/product/${product.id}`} onClick={onClose}>
                <img src={product.image} alt="" />
                <span>{product.name}</span>
                <strong>{formatCurrency(product.price)}</strong>
              </Link>
            )) : <p className="search-no-results">محصولی با این نام پیدا نشد.</p>}
            <Link className="search-all-results" to={`/collection?search=${encodeURIComponent(query.trim())}`} onClick={onClose}>دیدن همهٔ نتایج <span>←</span></Link>
          </div>
        )}
      </section>
    </div>
  )
}
