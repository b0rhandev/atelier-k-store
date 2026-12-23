import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { formatSize } from '../data/storefront'
import { products } from '../data/products'
import { formatCurrency } from '../utils/formatCurrency'

export default function WishlistPage({ onOpenCart }) {
  const { wishlist, toggleWishlist, addItem } = useCart()
  const savedProducts = wishlist.map((id) => products.find((product) => product.id === id)).filter(Boolean)

  const moveToBag = (product) => {
    addItem(product, product.colors[0].name, product.sizes[0])
    toggleWishlist(product.id)
    onOpenCart()
  }

  return (
    <main className="account-page page-shell">
      <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><span>علاقه‌مندی‌ها</span></div>
      <header className="account-heading"><span className="eyebrow">انتخاب‌های نگه‌داشته‌شده</span><h1>علاقه‌مندی‌ها</h1><p>{savedProducts.length.toLocaleString('fa-IR')} محصول ذخیره‌شده</p></header>
      {savedProducts.length ? (
        <div className="product-grid wishlist-grid">
          {savedProducts.map((product) => (
            <article className="wishlist-card" key={product.id}>
              <Link className="product-image-wrap" to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
              <div className="wishlist-card-info">
                <div><Link to={`/product/${product.id}`}>{product.name}</Link><span>{formatCurrency(product.price)}</span></div>
                <button className="remove-link" onClick={() => toggleWishlist(product.id)}>حذف</button>
              </div>
              <p>{product.colors[0].name} / {formatSize(product.sizes[0])}</p>
              <button className="button button-black wishlist-add" onClick={() => moveToBag(product)}>افزودن به سبد <span>←</span></button>
            </article>
          ))}
        </div>
      ) : (
        <section className="account-empty"><span aria-hidden="true">♡</span><h2>هنوز چیزی ذخیره نکرده‌اید.</h2><p>محصول‌های موردعلاقه‌تان را اینجا نگه دارید تا بعداً راحت‌تر پیدایشان کنید.</p><Link className="button button-black" to="/collection">دیدن مجموعه <span>↖</span></Link></section>
      )}
    </main>
  )
}
