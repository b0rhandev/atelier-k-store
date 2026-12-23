import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FilterBar from '../components/FilterBar'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const PAGE_SIZE = 8
export default function CollectionPage() {
  const [params, setParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const categoryParam = params.get('category') || ''
  const filters = useMemo(() => ({
    category: categoryParam,
    size: params.get('size') || '',
    color: params.get('color') || '',
    price: params.get('price') || '',
  }), [categoryParam, params])
  const sort = params.get('sort') || 'featured'
  const searchValue = params.get('search') || ''
  const search = searchValue.toLocaleLowerCase('fa-IR')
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
  const updateParam = (key, value) => {
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
    setPage(1)
  }
  const hasActiveFilters = ['category', 'size', 'color', 'price', 'sort', 'search'].some((key) => params.has(key))
  const clearFilters = () => {
    setParams({}, { replace: true })
    setPage(1)
  }
  return <main className="collection-page page-shell">
    <div className="breadcrumb"><Link to="/">خانه</Link><span>/</span><span>همهٔ محصولات</span></div>
    <div className="collection-heading"><div><span>انتخاب آتلیه ک</span><h1>{categoryParam || (search ? `جست‌وجو: ${searchValue}` : 'مجموعه')}</h1></div><p>با دقت طراحی‌شده.<br />برای زندگی روزمره.</p></div>
    <div className="collection-count">{visible.length.toLocaleString('fa-IR')} محصول</div>
    <FilterBar filters={filters} onChange={updateParam} sort={sort} onSortChange={(value) => updateParam('sort', value === 'featured' ? '' : value)} />
    {hasActiveFilters && <button className="clear-filters" onClick={clearFilters}>پاک کردن فیلترها <span>×</span></button>}
    {visible.length ? <div className="product-grid collection-grid">{visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-results"><p>محصولی با این مشخصات پیدا نشد.</p><button className="text-link" onClick={clearFilters}>پاک‌کردن فیلترها</button></div>}
    {visible.length > PAGE_SIZE && <nav className="pagination" aria-label="صفحه‌های مجموعه"><button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>قبلی</button><span>{currentPage.toLocaleString('fa-IR')} از {pageCount.toLocaleString('fa-IR')}</span><button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>بعدی</button></nav>}
  </main>
}
