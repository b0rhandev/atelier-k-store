import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FilterBar from '../components/FilterBar'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const PAGE_SIZE = 8
export default function CollectionPage() {
  const [params, setParams] = useSearchParams()
  const [filters, setFilters] = useState({ size: '', color: '', price: '' })
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const categoryParam = params.get('category') || ''
  const search = params.get('search')?.toLowerCase() || ''
  const visible = useMemo(() => {
    let result = products.filter((product) => {
      const inPrice = !filters.price || (filters.price === 'under300' ? product.price < 300 : filters.price === '300to500' ? product.price >= 300 && product.price <= 500 : product.price > 500)
      return (!categoryParam || product.category === categoryParam) && (!filters.size || product.sizes.includes(filters.size)) && (!filters.color || product.colors.some((color) => color.name.toLowerCase() === filters.color.toLowerCase())) && inPrice && (!search || `${product.name} ${product.category}`.toLowerCase().includes(search))
    })
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [filters, sort, search, categoryParam])
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const setFilter = (key, value) => {
    if (key === 'category') {
      const next = new URLSearchParams(params)
      value ? next.set('category', value) : next.delete('category')
      setParams(next, { replace: true })
    } else {
      setFilters((current) => ({ ...current, [key]: value }))
    }
    setPage(1)
  }
  return <main className="collection-page page-shell">
    <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><span>همهٔ محصولات</span></div>
    <div className="collection-heading"><div><span>انتخاب آتلیه ک</span><h1>{categoryParam || (search ? `جست‌وجو: ${params.get('search')}` : 'مجموعه')}</h1></div><p>با دقت طراحی‌شده.<br />برای زندگی روزمره.</p></div>
    <div className="collection-count">{visible.length.toLocaleString('fa-IR')} محصول</div>
    <FilterBar filters={{ ...filters, category: categoryParam }} onChange={setFilter} sort={sort} onSortChange={(value) => { setSort(value); setPage(1) }} />
    {visible.length ? <div className="product-grid collection-grid">{visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-results"><p>محصولی با این مشخصات پیدا نشد.</p><button className="text-link" onClick={() => { setFilters({ size: '', color: '', price: '' }); setParams({}) }}>پاک‌کردن فیلترها</button></div>}
    {visible.length > PAGE_SIZE && <nav className="pagination" aria-label="صفحه‌های مجموعه"><button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>قبلی</button><span>{currentPage.toLocaleString('fa-IR')} از {pageCount.toLocaleString('fa-IR')}</span><button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>بعدی</button></nav>}
  </main>
}
