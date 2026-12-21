import { PRODUCT_CATEGORIES, SIZE_LABELS } from '../data/storefront'
import { products } from '../data/products'

const sizes = Object.entries(SIZE_LABELS)
const colors = [...new Set(products.flatMap((product) => product.colors.map((color) => color.name)))]

export default function FilterBar({ filters, onChange, sort, onSortChange }) {
  return <div className="filter-bar">
    <div className="filter-selects">
      <label><span className="sr-only">دسته‌بندی</span><select value={filters.category} onChange={(event) => onChange('category', event.target.value)}><option value="">دسته‌بندی</option>{PRODUCT_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
      <label><span className="sr-only">سایز</span><select value={filters.size} onChange={(event) => onChange('size', event.target.value)}><option value="">سایز</option>{sizes.map(([size, label]) => <option key={size} value={size}>{label}</option>)}</select></label>
      <label><span className="sr-only">رنگ</span><select value={filters.color} onChange={(event) => onChange('color', event.target.value)}><option value="">رنگ</option>{colors.map((color) => <option key={color}>{color}</option>)}</select></label>
      <label><span className="sr-only">محدودهٔ قیمت</span><select value={filters.price} onChange={(event) => onChange('price', event.target.value)}><option value="">قیمت</option><option value="under300">کمتر از ۳۰۰ دلار</option><option value="300to500">از ۳۰۰ تا ۵۰۰ دلار</option><option value="over500">بیشتر از ۵۰۰ دلار</option></select></label>
    </div>
    <label className="sort-select"><span>مرتب‌سازی</span><select value={sort} onChange={(event) => onSortChange(event.target.value)}><option value="featured">پیشنهادی</option><option value="low">قیمت: کم به زیاد</option><option value="high">قیمت: زیاد به کم</option></select></label>
  </div>
}
