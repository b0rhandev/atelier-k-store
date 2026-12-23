import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const policies = {
  contact: {
    title: 'تماس با ما',
    body: 'برای پیگیری سفارش، شمارهٔ سفارش را در پیام خود درج کنید. پشتیبانی از شنبه تا پنجشنبه، ساعت ۹ تا ۱۷ پاسخ‌گوست.',
  },
  shipping: {
    title: 'ارسال و بازگشت کالا',
    body: 'ارسال استاندارد برای سفارش‌های بالای ۳۰۰ دلار رایگان است. کالاهای استفاده‌نشده و در بسته‌بندی اصلی، تا ۳۰ روز پس از تحویل قابل بازگشت هستند.',
  },
  care: {
    title: 'راهنمای نگهداری',
    body: 'برای حفظ کیفیت پارچه، برچسب نگهداری هر لباس را بررسی کنید. بافت‌های پشمی را تا کنید و در جای خشک نگه دارید؛ لباس‌های ابریشمی را از نور مستقیم دور کنید.',
  },
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [activePolicy, setActivePolicy] = useState('')
  useEffect(() => {
    if (!activePolicy) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActivePolicy('')
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activePolicy])
  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setEmail('')
    setNewsletterMessage('ایمیل شما برای خبرنامه ثبت شد.')
  }
  return <footer className="site-footer">
    <div className="footer-main">
      <div><Link className="footer-wordmark" to="/" dir="ltr">ATELIER K</Link><p>پوشاکی سنجیده<br />برای زندگی روزمره.</p></div>
      <div><h3>گشت‌وگذار</h3><Link to="/collection">همهٔ محصولات</Link><Link to="/collection?category=زنانه">زنانه</Link><Link to="/collection?category=مردانه">مردانه</Link></div>
      <div><h3>خدمات مشتریان</h3><button className="footer-info-link" onClick={() => setActivePolicy('contact')}>تماس با ما</button><button className="footer-info-link" onClick={() => setActivePolicy('shipping')}>ارسال و بازگشت کالا</button><button className="footer-info-link" onClick={() => setActivePolicy('care')}>راهنمای نگهداری</button></div>
      <div className="newsletter" id="newsletter"><h3>یادداشت‌هایی از آتلیه</h3><p>تازه‌ها و خبرهای کوتاه، گاهی.</p><form onSubmit={handleNewsletterSubmit}><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="نشانی ایمیل" aria-label="نشانی ایمیل" /><button type="submit" aria-label="ثبت‌نام">←</button></form>{newsletterMessage && <p role="status">{newsletterMessage}</p>}</div>
    </div>
    <div className="footer-bottom"><span>© ۲۰۲۶ <span dir="ltr">ATELIER K</span></span><span>با دقت و نیت ساخته‌شده</span><span>دلار آمریکا</span></div>
    {activePolicy && <div className="modal-layer" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePolicy('') }}><section className="policy-modal" role="dialog" aria-modal="true" aria-labelledby="policy-title" dir="rtl"><button className="drawer-close" onClick={() => setActivePolicy('')} aria-label="بستن">×</button><span className="eyebrow">خدمات مشتریان</span><h2 id="policy-title">{policies[activePolicy].title}</h2><p>{policies[activePolicy].body}</p><button className="button button-black" onClick={() => setActivePolicy('')}>متوجه شدم</button></section></div>}
  </footer>
}
