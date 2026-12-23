import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatSize } from '../data/storefront'
import { formatCurrency } from '../utils/formatCurrency'

const ORDER_HISTORY_KEY = 'orderHistory'

function readOrderHistory() {
  try {
    const saved = window.localStorage.getItem(ORDER_HISTORY_KEY)
    if (!saved) return { orders: [], error: '' }
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) throw new Error('Order history is not a list.')
    return { orders: parsed, error: '' }
  } catch (error) {
    console.error('Unable to read order history.', error)
    return {
      orders: [],
      error: 'بارگذاری سفارش‌ها ممکن نشد. فضای ذخیره‌سازی مرورگر را بررسی کنید.',
    }
  }
}

export default function AccountPage() {
  const [history] = useState(readOrderHistory)
  const { orders, error: historyError } = history

  return (
    <main className="account-page page-shell">
      <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><span>حساب کاربری</span></div>
      <header className="account-heading"><span className="eyebrow">فضای شخصی شما</span><h1>حساب کاربری</h1><p>سفارش‌ها و انتخاب‌های ذخیره‌شدهٔ شما</p></header>
      <nav className="account-quick-links" aria-label="دسترسی‌های حساب"><Link to="/wishlist">علاقه‌مندی‌ها <span>↖</span></Link><Link to="/collection">دیدن مجموعه <span>↖</span></Link></nav>
      <section className="order-history">
        <div className="section-heading"><div><span>خریدهای شما</span><h2>تاریخچهٔ سفارش‌ها</h2></div><span>{orders.length.toLocaleString('fa-IR')} سفارش</span></div>
        {historyError && <p className="checkout-error" role="alert">{historyError}</p>}
        {orders.length ? orders.map((order) => (
          <article className="order-card" key={order.id}>
            <header><div><span className="eyebrow">شمارهٔ سفارش</span><strong dir="ltr">{order.id}</strong></div><span className="order-status">{order.status || 'ثبت‌شده'}</span></header>
            <div className="order-card-meta"><span>{new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' }).format(new Date(order.date))}</span><strong>{formatCurrency(order.total)}</strong></div>
            <div className="order-card-items">{order.items?.map((item) => (
              <div key={`${order.id}-${item.id}-${item.color}-${item.size}`}><span>{item.name} · {item.color} / {formatSize(item.size)} × {item.quantity.toLocaleString('fa-IR')}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>
            ))}</div>
          </article>
        )) : !historyError && (
          <div className="account-empty order-empty"><span aria-hidden="true">—</span><h2>هنوز سفارشی ثبت نشده است.</h2><p>پس از ثبت سفارش، جزئیات خریدتان در این بخش نمایش داده می‌شود.</p><Link className="button button-black" to="/collection">شروع گشت‌وگذار <span>↖</span></Link></div>
        )}
      </section>
    </main>
  )
}
