import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function HomePage() {
  const featuredProducts = [
    products[0],
    products[2],
    products[4],
    products[8],
  ]
  const newArrivals = [
    ...products.filter((product) => product.tag === 'تازه‌رسیده'),
    products[9],
  ].slice(0, 4)

  return <main>
    <section className="home-hero"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90" alt="نمایی از مجموعهٔ پاییز در استودیویی روشن" /><div className="hero-copy"><span>ATELIER K — مجموعهٔ شمارهٔ ۶</span><h1>سادگی،<br />با بیانی ماندگار.</h1><p>پاییز / زمستان ۱۴۰۵</p><Link className="button button-light" to="/collection">دیدن مجموعه <span>↖</span></Link></div><div className="hero-index">۰۱ — ۰۴</div></section>
    <section className="home-intro"><span>برای هر روز، با دقت</span><p>لایه‌های سنجیده. بافت‌های طبیعی.<br />پوشیدنی‌هایی برای ماندن.</p><Link to="/collection">دیدن مجموعه <span>↖</span></Link></section>
    <section className="featured-section page-shell"><div className="section-heading"><div><span>انتخاب فصل</span><h2>ضروری‌های ماندگار</h2></div><Link to="/collection">دیدن همه <span>↖</span></Link></div><div className="product-grid product-grid-home">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="editorial-split"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85" alt="نگاهی به لایه‌های طبیعی پوشاک" loading="lazy" /></div><div className="editorial-copy"><span>دفتر آتلیه — ۰۱</span><h2>کمتر،<br />اما بهتر.</h2><p>بهترین کمد لباس یک‌شبه ساخته نمی‌شود؛ آرام‌آرام و با انتخاب‌هایی شکل می‌گیرد که خوب ساخته شده‌اند و بارها پوشیده می‌شوند.</p><Link className="text-link" to="/collection">نگاه ما <span>↖</span></Link></div></section>
    <section className="featured-section page-shell arrivals-section"><div className="section-heading"><div><span>تازه‌رسیده</span><h2>تازه از آتلیه</h2></div><Link to="/collection">دیدن تازه‌ها <span>↖</span></Link></div><div className="product-grid arrivals-grid">{newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>
  </main>
}
