import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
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
      <div><h3>خدمات مشتریان</h3><a href="#newsletter">تماس با ما</a><a href="#newsletter">ارسال و بازگشت کالا</a><a href="#newsletter">راهنمای نگهداری</a></div>
      <div className="newsletter" id="newsletter"><h3>یادداشت‌هایی از آتلیه</h3><p>تازه‌ها و خبرهای کوتاه، گاهی.</p><form onSubmit={handleNewsletterSubmit}><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="نشانی ایمیل" aria-label="نشانی ایمیل" /><button type="submit" aria-label="ثبت‌نام">←</button></form>{newsletterMessage && <p role="status">{newsletterMessage}</p>}</div>
    </div>
    <div className="footer-bottom"><span>© ۲۰۲۶ <span dir="ltr">ATELIER K</span></span><span>با دقت و نیت ساخته‌شده</span><span>دلار آمریکا</span></div>
  </footer>
}
