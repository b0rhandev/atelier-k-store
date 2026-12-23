import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { formatCurrency } from '../utils/formatCurrency'

export default function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0)
  const { wishlist, toggleWishlist } = useCart()
  const isWishlisted = wishlist.includes(product.id)
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link className="product-image-link" to={`/product/${product.id}`} aria-label={`دیدن ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}</Link>
      <button className={`product-wishlist ${isWishlisted ? 'is-active' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={isWishlisted ? `حذف ${product.name} از علاقه‌مندی‌ها` : `افزودن ${product.name} به علاقه‌مندی‌ها`} aria-pressed={isWishlisted}>♡</button>
      <Link className="product-quick-view" to={`/product/${product.id}`}>مشاهدهٔ محصول <span>↖</span></Link>
    </div>
    <div className="product-card-meta"><div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="product-price">{formatCurrency(product.price)}</span></div><span className="product-color-name">{product.colors[selectedColor].name}</span></div>
    <div className="swatch-list product-swatches" aria-label={`رنگ‌های ${product.name}`}>{product.colors.map((color, index) => <button key={color.name} className={`swatch ${selectedColor === index ? 'selected' : ''}`} style={{ '--swatch-color': color.hex }} aria-label={color.name} title={color.name} aria-pressed={selectedColor === index} onClick={() => setSelectedColor(index)} />)}</div>
  </article>
}
