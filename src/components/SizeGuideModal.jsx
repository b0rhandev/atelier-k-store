import { useEffect, useRef } from 'react'

const measurements = [
  ['XS', '۸۰–۸۴', '۶۲–۶۶', '۸۶–۹۰', '۶۰'],
  ['S', '۸۵–۸۹', '۶۷–۷۱', '۹۱–۹۵', '۶۱'],
  ['M', '۹۰–۹۴', '۷۲–۷۶', '۹۶–۱۰۰', '۶۲'],
  ['L', '۹۵–۱۰۱', '۷۷–۸۳', '۱۰۱–۱۰۷', '۶۳'],
  ['XL', '۱۰۲–۱۰۸', '۸۴–۹۰', '۱۰۸–۱۱۴', '۶۴'],
]

export default function SizeGuideModal({ onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="modal-layer" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="size-guide-modal" role="dialog" aria-modal="true" aria-labelledby="size-guide-title" dir="rtl">
        <button ref={closeRef} className="drawer-close" onClick={onClose} aria-label="بستن راهنمای سایز">×</button>
        <span className="eyebrow">راهنمای اندازه‌ها</span>
        <h2 id="size-guide-title">راهنمای سایز</h2>
        <p>اندازه‌ها بر اساس بدن و به سانتی‌متر هستند. برای اندازه‌گیری، متر را آزاد و موازی زمین نگه دارید.</p>
        <div className="size-table-wrap">
          <table>
            <thead><tr><th>سایز</th><th>دور سینه</th><th>دور کمر</th><th>دور باسن</th><th>قد</th></tr></thead>
            <tbody>{measurements.map((row) => <tr key={row[0]}>{row.map((cell, index) => index ? <td key={index}>{cell}</td> : <th scope="row" key={index}>{cell}</th>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="size-guide-note">اگر بین دو سایز هستید، برای برش راحت‌تر سایز بزرگ‌تر را انتخاب کنید.</p>
      </section>
    </div>
  )
}
