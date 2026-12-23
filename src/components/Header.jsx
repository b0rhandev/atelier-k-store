import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import SearchOverlay from './SearchOverlay'

const SearchIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
const BagIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
const UserIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>
const HeartIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" /></svg>

export default function Header({ onOpenCart }) {
  const { itemCount, wishlist } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeSearch = useCallback(() => setSearchOpen(false), [])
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
        <Link className="icon-button account-link" to="/account" aria-label="حساب کاربری"><UserIcon /></Link>
        <Link className="header-wishlist icon-button" to="/wishlist" aria-label={`علاقه‌مندی‌ها، ${wishlist.length.toLocaleString('fa-IR')} محصول`}><HeartIcon />{wishlist.length > 0 && <span className="header-count">{wishlist.length.toLocaleString('fa-IR')}</span>}</Link>
        <button className="bag-link" type="button" onClick={onOpenCart} aria-label={`بازکردن سبد خرید، ${itemCount.toLocaleString('fa-IR')} کالا`}><BagIcon /><span>سبد ({itemCount.toLocaleString('fa-IR')})</span></button>
      </div>
    </header>
    {searchOpen && <SearchOverlay onClose={closeSearch} />}
  </>
}
