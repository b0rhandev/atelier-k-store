import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatSize } from '../data/storefront'
import { useCart } from '../context/useCart'
import { formatCurrency } from '../utils/formatCurrency'

export default function CartDrawer({ isOpen, onClose }) {
  const { items, itemCount, subtotal, removeItem, updateQuantity } = useCart()

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="drawer-layer">
      <button className="drawer-backdrop" onClick={onClose} aria-label="بستن سبد خرید" />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" dir="rtl">
        <div className="drawer-heading">
          <div>
            <span>انتخاب‌های شما</span>
            <h2 id="cart-drawer-title">سبد خرید ({itemCount.toLocaleString('fa-IR')})</h2>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="بستن">×</button>
        </div>
        {items.length ? (
          <>
            <div className="drawer-items">
              {items.map(({ product, color, size, quantity }) => (
                <article className="drawer-item" key={`${product.id}-${color}-${size}`}>
                  <Link to={`/product/${product.id}`} className="drawer-item-image" onClick={onClose}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="drawer-item-info">
                    <Link to={`/product/${product.id}`} onClick={onClose}>{product.name}</Link>
                    <span>{color} / {formatSize(size)}</span>
                    <div className="drawer-item-controls">
                      <div className="quantity-stepper" aria-label={`تعداد ${product.name}`}>
                        <button onClick={() => updateQuantity(product.id, color, size, quantity - 1)} aria-label="کم‌کردن تعداد">−</button>
                        <span>{quantity.toLocaleString('fa-IR')}</span>
                        <button onClick={() => updateQuantity(product.id, color, size, quantity + 1)} aria-label="زیادکردن تعداد">+</button>
                      </div>
                      <button className="remove-link" onClick={() => removeItem(product.id, color, size)}>حذف</button>
                    </div>
                    <strong>{formatCurrency(product.price * quantity)}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="drawer-footer">
              <div className="drawer-subtotal"><span>جمع جزء</span><strong>{formatCurrency(subtotal)}</strong></div>
              <p>هزینهٔ ارسال و مالیات در مرحلهٔ بعد محاسبه می‌شود.</p>
              <Link className="button button-black drawer-checkout" to="/checkout" onClick={onClose}>ادامه به پرداخت <span>←</span></Link>
              <Link className="drawer-cart-link" to="/cart" onClick={onClose}>مشاهدهٔ سبد خرید</Link>
            </div>
          </>
        ) : (
          <div className="drawer-empty">
            <p>سبد خرید شما هنوز خالی است.</p>
            <Link className="button button-black" to="/collection" onClick={onClose}>دیدن مجموعه <span>↖</span></Link>
          </div>
        )}
      </aside>
    </div>
  )
}
