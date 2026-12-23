import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/formatCurrency'

export default function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0)
  return <article className="product-card">
    <Link className="product-image-wrap" to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}</Link>
    <div className="product-card-meta"><div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="product-price">{formatCurrency(product.price)}</span></div><span className="product-color-name">{product.colors[selectedColor].name}</span></div>
    <div className="swatch-list product-swatches" aria-label={`رنگ‌های ${product.name}`}>{product.colors.map((color, index) => <button key={color.name} className={`swatch ${selectedColor === index ? 'selected' : ''}`} style={{ '--swatch-color': color.hex }} aria-label={color.name} title={color.name} aria-pressed={selectedColor === index} onClick={() => setSelectedColor(index)} />)}</div>
  </article>
}
