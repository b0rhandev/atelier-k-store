import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/useCart'

const SearchIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
const BagIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
const UserIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>

export default function Header() {
  const { itemCount } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/collection${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`)
    setSearchOpen(false)
  }
  return <>
    <div className="announcement">ارسال رایگان برای سفارش‌های بالای ۳۰۰ دلار</div>
    <header className="site-header">
      <button className="icon-button mobile-menu-toggle" aria-label="باز و بسته کردن منو" onClick={() => setMenuOpen(!menuOpen)}><span className="menu-lines" /></button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="ناوبری اصلی">
        <Link to="/collection" onClick={() => setMenuOpen(false)}>همهٔ محصولات</Link><Link to="/collection?category=زنانه" onClick={() => setMenuOpen(false)}>زنانه</Link><Link to="/collection?category=مردانه" onClick={() => setMenuOpen(false)}>مردانه</Link><Link to="/collection?category=اکسسوری" onClick={() => setMenuOpen(false)}>اکسسوری</Link>
      </nav>
      <Link className="wordmark" to="/" dir="ltr" aria-label="صفحهٔ اصلی آتلیه ک">ATELIER K<span>®</span></Link>
      <div className="header-actions">
        <button className="icon-button search-trigger" aria-label="جست‌وجو" onClick={() => setSearchOpen(!searchOpen)}><SearchIcon /></button>
        <Link className="icon-button account-link" to="/cart" aria-label="حساب کاربری"><UserIcon /></Link>
        <Link className="bag-link" to="/cart" aria-label={`سبد خرید، ${itemCount.toLocaleString('fa-IR')} کالا`}><BagIcon /><span>سبد ({itemCount.toLocaleString('fa-IR')})</span></Link>
      </div>
      {searchOpen && <form className="search-panel" onSubmit={submitSearch}><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجو در مجموعه" aria-label="جست‌وجوی محصولات" /><button type="submit">جست‌وجو</button></form>}
    </header>
  </>
}
