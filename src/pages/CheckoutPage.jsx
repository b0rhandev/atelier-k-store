import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { PROMO_CODE, formatSize } from '../data/storefront'
import { formatCurrency } from '../utils/formatCurrency'

const ORDER_HISTORY_KEY = 'orderHistory'
const toEnglishDigits = (value) => value.replace(/[۰-۹]/g, (digit) =>
  String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)),
)

function getOrderHistory() {
  const saved = window.localStorage.getItem(ORDER_HISTORY_KEY)
  if (!saved) return []
  const orders = JSON.parse(saved)
  if (!Array.isArray(orders)) throw new Error('Order history is not a list.')
  return orders
}

export default function CheckoutPage() {
  const { items, subtotal, discount, promoCode, applyPromo, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [shipping, setShipping] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    method: 'standard',
  })
  const [promo, setPromo] = useState('')
  const [promoMessage, setPromoMessage] = useState('')
  const [checkoutError, setCheckoutError] = useState('')
  const [order, setOrder] = useState(null)

  const shippingCost = shipping.method === 'express' ? 35 : subtotal >= 300 ? 0 : 18
  const tax = Math.round(Math.max(0, subtotal - discount) * 0.08 * 100) / 100
  const total = Math.round((subtotal - discount + shippingCost + tax) * 100) / 100
  const estimatedDelivery = useMemo(() => shipping.method === 'express' ? '۱ تا ۲ روز کاری' : '۳ تا ۵ روز کاری', [shipping.method])

  const updateShipping = (event) => {
    const { name, value } = event.target
    setShipping((current) => ({ ...current, [name]: name === 'phone' ? toEnglishDigits(value) : value }))
  }

  const continueToReview = (event) => {
    event.preventDefault()
    setCheckoutError('')
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePromo = (event) => {
    event.preventDefault()
    if (applyPromo(promo)) {
      setPromoMessage('کد تخفیف ۱۰٪ اعمال شد.')
      setPromo('')
    } else {
      setPromoMessage(`کد تخفیف معتبر نیست. از کد ${PROMO_CODE} استفاده کنید.`)
    }
  }

  const placeOrder = () => {
    setCheckoutError('')
    try {
      const newOrder = {
        id: `AK-${String(Date.now()).slice(-6)}`,
        date: new Date().toISOString(),
        status: 'ثبت‌شده',
        customer: {
          fullName: shipping.fullName.trim(),
          phone: shipping.phone,
          city: shipping.city.trim(),
          address: shipping.address.trim(),
        },
        shippingMethod: shipping.method,
        items: items.map(({ product, color, size, quantity }) => ({
          id: product.id,
          name: product.name,
          image: product.image,
          color,
          size,
          quantity,
          price: product.price,
        })),
        subtotal,
        discount,
        promoCode,
        shipping: shippingCost,
        tax,
        total,
      }
      const history = getOrderHistory()
      window.localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify([newOrder, ...history]))
      clearCart()
      setOrder(newOrder)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      console.error('Unable to save the completed order.', error)
      setCheckoutError('ثبت سفارش انجام نشد. لطفاً فضای ذخیره‌سازی مرورگر را بررسی و دوباره تلاش کنید.')
    }
  }

  if (order) {
    return (
      <main className="checkout-page page-shell">
        <section className="order-confirmation" role="status">
          <span className="confirmation-mark" aria-hidden="true">✓</span>
          <span className="eyebrow">از انتخاب شما سپاسگزاریم</span>
          <h1>سفارش ثبت شد.</h1>
          <p>شمارهٔ سفارش شما <strong dir="ltr">{order.id}</strong> است. جزئیات سفارش در حساب شما نگهداری می‌شود.</p>
          <Link className="button button-black" to="/account">مشاهدهٔ سفارش‌ها <span>↖</span></Link>
        </section>
      </main>
    )
  }

  if (!items.length) {
    return (
      <main className="checkout-page page-shell">
        <section className="checkout-empty">
          <h1>سبد خرید خالی است.</h1>
          <p>برای ادامهٔ پرداخت، ابتدا محصولی به سبد خرید اضافه کنید.</p>
          <Link className="button button-black" to="/collection">دیدن مجموعه <span>↖</span></Link>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-page page-shell">
      <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><Link to="/cart">سبد خرید</Link><span>/</span><span>پرداخت</span></div>
      <header className="checkout-heading">
        <span className="eyebrow">خریدی سنجیده</span>
        <h1>تکمیل سفارش</h1>
        <div className="checkout-steps" aria-label="مراحل پرداخت">
          <span className={step === 1 ? 'active' : 'complete'}>۱. اطلاعات ارسال</span>
          <span className={step === 2 ? 'active' : ''}>۲. مرور و تأیید</span>
        </div>
      </header>

      <div className="checkout-layout">
        <section className="checkout-main">
          {step === 1 ? (
            <form className="checkout-form" onSubmit={continueToReview}>
              <h2>اطلاعات تماس و ارسال</h2>
              <label>نام و نام خانوادگی<input name="fullName" autoComplete="name" required value={shipping.fullName} onChange={updateShipping} /></label>
              <label>شمارهٔ همراه<input name="phone" type="tel" inputMode="numeric" autoComplete="tel" pattern="09[0-9]{9}" title="شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد." placeholder="۰۹۱۲۳۴۵۶۷۸۹" required value={shipping.phone} onChange={updateShipping} /></label>
              <label>شهر<input name="city" autoComplete="address-level2" required value={shipping.city} onChange={updateShipping} /></label>
              <label>نشانی پستی<textarea name="address" autoComplete="street-address" rows="3" required value={shipping.address} onChange={updateShipping} /></label>
              <fieldset className="shipping-methods">
                <legend>روش ارسال</legend>
                <label className="shipping-option">
                  <input type="radio" name="method" value="standard" checked={shipping.method === 'standard'} onChange={updateShipping} />
                  <span><strong>ارسال استاندارد</strong><small>{subtotal >= 300 ? 'رایگان برای این سفارش' : '۳ تا ۵ روز کاری'}</small></span>
                  <b>{subtotal >= 300 ? 'رایگان' : formatCurrency(18)}</b>
                </label>
                <label className="shipping-option">
                  <input type="radio" name="method" value="express" checked={shipping.method === 'express'} onChange={updateShipping} />
                  <span><strong>ارسال سریع</strong><small>۱ تا ۲ روز کاری</small></span>
                  <b>{formatCurrency(35)}</b>
                </label>
              </fieldset>
              <button className="button button-black checkout-next" type="submit">ادامه برای مرور سفارش <span>←</span></button>
            </form>
          ) : (
            <section className="checkout-review">
              <div className="review-heading"><div><span className="eyebrow">مرحلهٔ دوم</span><h2>مرور سفارش</h2></div><button className="text-link" onClick={() => setStep(1)}>ویرایش اطلاعات</button></div>
              <div className="review-address"><strong>{shipping.fullName}</strong><span dir="ltr">{shipping.phone}</span><span>{shipping.city}، {shipping.address}</span><small>ارسال {shipping.method === 'express' ? 'سریع' : 'استاندارد'} · {estimatedDelivery}</small></div>
              <div className="review-items">{items.map(({ product, color, size, quantity }) => (
                <article className="review-item" key={`${product.id}-${color}-${size}`}>
                  <img src={product.image} alt="" />
                  <div><strong>{product.name}</strong><span>{color} / {formatSize(size)} · تعداد {quantity.toLocaleString('fa-IR')}</span></div>
                  <b>{formatCurrency(product.price * quantity)}</b>
                </article>
              ))}</div>
              {!promoCode && <form className="promo-form checkout-promo" onSubmit={handlePromo}><label htmlFor="checkout-promo">کد تخفیف</label><div><input id="checkout-promo" value={promo} onChange={(event) => setPromo(event.target.value)} placeholder={PROMO_CODE} /><button type="submit">اعمال</button></div>{promoMessage && <p role="status">{promoMessage}</p>}</form>}
              {promoCode && <p className="checkout-promo-active">کد {promoCode} در سفارش شما اعمال شده است.</p>}
              <button className="button button-black checkout-next" onClick={placeOrder}>تأیید سفارش و پرداخت <span>←</span></button>
              <p className="mock-payment-note">پرداخت در این نسخه نمایشی انجام نمی‌شود؛ سفارش آزمایشی در حساب شما ثبت خواهد شد.</p>
            </section>
          )}
          {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
        </section>

        <aside className="checkout-summary">
          <h2>خلاصهٔ سفارش</h2>
          <div className="summary-row"><span>جمع جزء</span><span>{formatCurrency(subtotal)}</span></div>
          {discount > 0 && <div className="summary-row discount-row"><span>تخفیف ({promoCode})</span><span>−{formatCurrency(discount)}</span></div>}
          <div className="summary-row"><span>ارسال</span><span>{shippingCost ? formatCurrency(shippingCost) : 'رایگان'}</span></div>
          <div className="summary-row"><span>مالیات تخمینی (۸٪)</span><span>{formatCurrency(tax)}</span></div>
          <div className="summary-total"><span>مبلغ کل</span><strong>{formatCurrency(total)}</strong></div>
        </aside>
      </div>
    </main>
  )
}
