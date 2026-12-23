import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { PROMO_CODE, formatSize } from '../data/storefront'
import { formatCurrency } from '../utils/formatCurrency'

export default function CartPage() {
  const { items, itemCount, subtotal, discount, promoCode, removeItem, updateQuantity, applyPromo, clearPromo } = useCart()
  const [promo, setPromo] = useState('')
  const [promoMessage, setPromoMessage] = useState('')
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const shipping = subtotal === 0 || subtotal >= 300 ? 0 : 18
  const tax = Math.round(Math.max(0, subtotal - discount) * 0.08 * 100) / 100
  const total = Math.round((subtotal - discount + shipping + tax) * 100) / 100
  const handlePromo = (event) => {
    event.preventDefault()
    if (applyPromo(promo)) { setPromoMessage('تخفیف ۱۰٪ اعمال شد.'); setPromo('') } else setPromoMessage('کد واردشده معتبر نیست.')
  }
  return <main className="cart-page page-shell">
    <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><span>سبد خرید</span></div><h1>سبد خرید <span>({itemCount.toLocaleString('fa-IR')})</span></h1>
    {!items.length ? <div className="empty-cart"><p>سبد خرید شما هنوز خالی است.</p><Link className="button button-black" to="/collection">دیدن مجموعه <span>↖</span></Link></div> : <div className="cart-layout">
      <section className="cart-items" aria-label="محصولات سبد خرید">{items.map(({ product, color, size, quantity }) => <article className="cart-item" key={`${product.id}-${color}-${size}`}>
        <Link to={`/product/${product.id}`} className="cart-item-image"><img src={product.image} alt={product.name} /></Link><div className="cart-item-info"><div className="cart-item-title"><div><Link to={`/product/${product.id}`}>{product.name}</Link><p>{color} / {formatSize(size)}</p></div><span>{formatCurrency(product.price * quantity)}</span></div><div className="cart-item-controls"><div className="quantity-stepper" aria-label={`تعداد ${product.name}`}><button onClick={() => updateQuantity(product.id, color, size, quantity - 1)} aria-label="کم‌کردن تعداد">−</button><span>{quantity.toLocaleString('fa-IR')}</span><button onClick={() => updateQuantity(product.id, color, size, quantity + 1)} aria-label="زیادکردن تعداد">+</button></div><button className="remove-link" onClick={() => removeItem(product.id, color, size)}>حذف</button></div></div>
      </article>)}</section>
      <aside className="order-summary"><h2>خلاصهٔ سفارش</h2><div className="summary-row"><span>جمع جزء</span><span>{formatCurrency(subtotal)}</span></div>{discount > 0 && <div className="summary-row discount-row"><span>تخفیف ({promoCode}) <button onClick={clearPromo}>حذف</button></span><span>−{formatCurrency(discount)}</span></div>}<div className="summary-row"><span>هزینهٔ ارسال</span><span>{shipping === 0 ? 'رایگان' : formatCurrency(shipping)}</span></div><p className="shipping-note">{subtotal < 300 ? `برای ارسال رایگان ${formatCurrency(300 - subtotal)} دیگر خرید کنید.` : 'ارسال رایگان برای سفارش شما اعمال شد.'}</p><div className="summary-row"><span>مالیات تخمینی</span><span>{formatCurrency(tax)}</span></div>
        {!promoCode && <form className="promo-form" onSubmit={handlePromo}><label htmlFor="promo-code">کد تخفیف</label><div><input id="promo-code" value={promo} onChange={(event) => setPromo(event.target.value)} placeholder={PROMO_CODE} /><button type="submit">اعمال</button></div>{promoMessage && <p role="status">{promoMessage}</p>}</form>}
        <div className="summary-total"><span>مبلغ کل</span><span>{formatCurrency(total)}</span></div><button className="button button-black checkout-button" onClick={() => setCheckoutMessage('پرداخت آنلاین به‌زودی فعال می‌شود؛ سبد خرید شما ذخیره است.')}>ادامه به پرداخت <span>←</span></button>{checkoutMessage && <p className="detail-message" role="status">{checkoutMessage}</p>}<p className="secure-note">مالیات نهایی هنگام پرداخت محاسبه می‌شود.</p>
      </aside>
    </div>}
    <Link className="text-link back-to-shop" to="/collection">→ بازگشت به خرید</Link>
  </main>
}
