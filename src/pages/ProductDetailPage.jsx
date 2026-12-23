import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import SizeGuideModal from '../components/SizeGuideModal'
import { useCart } from '../context/useCart'
import { products } from '../data/products'
import { formatSize } from '../data/storefront'
import { formatCurrency } from '../utils/formatCurrency'

export default function ProductDetailPage({ onOpenCart }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [colorIndex, setColorIndex] = useState(0)
  const [size, setSize] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const [message, setMessage] = useState('')
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const { addItem, wishlist, toggleWishlist } = useCart()
  const navigate = useNavigate()
  if (!product) return <main className="not-found"><h1>محصول پیدا نشد</h1><Link to="/collection">بازگشت به مجموعه ↖</Link></main>
  const images = [product.image]
  const addToBag = () => {
    if (!size) { setMessage('برای ادامه، لطفاً سایز را انتخاب کنید.'); return }
    addItem(product, product.colors[colorIndex].name, size)
    setMessage('به سبد خرید اضافه شد.')
    onOpenCart()
  }
  return <main className="product-detail page-shell">
    <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><Link to="/collection">مجموعه</Link><span>/</span><span>{product.name}</span></div>
    <div className="detail-layout">
      <div className="detail-gallery"><div className="detail-main-image"><img src={images[activeImage]} alt={product.name} /></div>{images.length > 1 && <div className="detail-thumbnails">{images.map((src, index) => <button className={activeImage === index ? 'active' : ''} key={src + index} onClick={() => setActiveImage(index)} aria-label={`نمایش تصویر ${(index + 1).toLocaleString('fa-IR')}`}><img src={src} alt="" /></button>)}</div>}</div>
      <section className="detail-info"><span className="detail-category">{product.category} — ATELIER K</span><h1>{product.name}</h1><p className="detail-price">{formatCurrency(product.price)}</p>{product.stock <= 5 && <p className="low-stock">{`موجودی محدود · فقط ${product.stock.toLocaleString('fa-IR')} عدد باقی مانده`}</p>}<p className="detail-blurb">{product.description}</p>
        <div className="choice-block"><div className="choice-label"><span>رنگ</span><span>{product.colors[colorIndex].name}</span></div><div className="swatch-list detail-swatches">{product.colors.map((color, index) => <button key={color.name} className={`swatch large-swatch ${colorIndex === index ? 'selected' : ''}`} style={{ backgroundColor: color.hex }} onClick={() => setColorIndex(index)} aria-label={color.name} aria-pressed={colorIndex === index} />)}</div></div>
        <div className="choice-block"><div className="choice-label"><span>سایز</span><button className="size-guide" onClick={() => setSizeGuideOpen(true)}>راهنمای سایز</button></div><div className="size-options">{product.sizes.map((option) => <button className={size === option ? 'selected' : ''} key={option} onClick={() => { setSize(option); setMessage('') }}>{formatSize(option)}</button>)}</div></div>
        <button className="button button-black add-button" onClick={addToBag}>افزودن به سبد <span>{formatCurrency(product.price)}</span></button><button className={`wishlist-button ${wishlist.includes(product.id) ? 'wishlisted' : ''}`} onClick={() => toggleWishlist(product.id)}>{wishlist.includes(product.id) ? '♥' : '♡'} &nbsp; {wishlist.includes(product.id) ? 'ذخیره‌شده در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}</button>
        {message && <p className="detail-message" role="status">{message}</p>}
        <div className="accordion-list"><details open><summary>توضیحات و برش</summary><p>{product.description} برای ایستایی راحت و خوش‌فرم طراحی شده است.</p></details><details><summary>جنس و نگهداری</summary><p>{product.material}</p></details><details><summary>ارسال و بازگشت کالا</summary><p>برای سفارش‌های بالای ۳۰۰ دلار ارسال استاندارد رایگان است. کالاهای استفاده‌نشده تا ۳۰ روز پس از تحویل قابل‌مرجوع هستند.</p></details></div>
        <button className="text-link continue-link" onClick={() => navigate('/collection')}>ادامهٔ گشت‌وگذار <span>↖</span></button>
      </section>
    </div>
    {sizeGuideOpen && <SizeGuideModal onClose={() => setSizeGuideOpen(false)} />}
  </main>
}
